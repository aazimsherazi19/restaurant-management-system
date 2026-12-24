/**
 * Order Controller
 * Handles customer checkout, order tracking, and admin order management.
 * Uses MySQL transactions (START TRANSACTION, COMMIT, ROLLBACK) for checkout integrity.
 */

const { pool } = require('../config/db');
const { sendSuccess, sendError } = require('../utils/responseHelper');

// @desc    Customer Checkout (Places new order with line items using transaction)
// @route   POST /api/orders
// @access  Private (Authenticated customers)
const createOrder = async (req, res, next) => {
  const { delivery_address, items } = req.body;
  const userId = req.user.user_id;

  // 1. Validation (before acquiring a pool connection)
  if (!delivery_address || typeof delivery_address !== 'string' || delivery_address.trim() === '') {
    return sendError(res, 400, 'A valid delivery address is required.');
  }

  if (!Array.isArray(items) || items.length === 0) {
    return sendError(res, 400, 'Order must contain at least one menu item.');
  }

  let connection;
  let transactionStarted = false;

  try {
    connection = await pool.getConnection();

    // 2. Begin MySQL Transaction
    await connection.beginTransaction();
    transactionStarted = true;

    let calculatedTotal = 0;
    const verifiedLineItems = [];

    // 3. Verify each item in database (Never trust frontend prices or availability)
    for (const item of items) {
      const itemId = Number(item.item_id);
      const quantity = parseInt(item.quantity, 10);

      if (!itemId || isNaN(quantity) || quantity <= 0) {
        await connection.rollback();
        transactionStarted = false;
        return sendError(res, 400, 'Each item must have a valid item_id and a positive quantity.');
      }

      const [dbRows] = await connection.execute(
        'SELECT item_id, name, price, availability FROM Menu_Items WHERE item_id = ?',
        [itemId]
      );

      if (dbRows.length === 0) {
        await connection.rollback();
        transactionStarted = false;
        return sendError(res, 404, `Menu item with ID ${itemId} does not exist.`);
      }

      const dbItem = dbRows[0];

      if (!dbItem.availability) {
        await connection.rollback();
        transactionStarted = false;
        return sendError(
          res,
          400,
          `"${dbItem.name}" is currently out of stock. Please remove it from your cart before proceeding.`
        );
      }

      const unitPrice = parseFloat(dbItem.price);
      const lineSubtotal = unitPrice * quantity;
      calculatedTotal += lineSubtotal;

      verifiedLineItems.push({
        item_id: dbItem.item_id,
        name: dbItem.name,
        quantity,
        unit_price: unitPrice,
        subtotal: lineSubtotal,
      });
    }

    // Round total to 2 decimal places
    calculatedTotal = Math.round(calculatedTotal * 100) / 100;

    // 4. Insert Order Header
    const [orderResult] = await connection.execute(`
      INSERT INTO Orders (user_id, order_date, total_amount, status, delivery_address)
      VALUES (?, NOW(), ?, 'Pending', ?)
    `, [userId, calculatedTotal, delivery_address.trim()]);

    const newOrderId = orderResult.insertId;

    // 5. Insert Order Items (Preserving unit_price at time of checkout)
    for (const lineItem of verifiedLineItems) {
      await connection.execute(`
        INSERT INTO Order_Items (order_id, item_id, quantity, unit_price)
        VALUES (?, ?, ?, ?)
      `, [newOrderId, lineItem.item_id, lineItem.quantity, lineItem.unit_price]);
    }

    // 6. Commit Transaction to persist changes atomically
    await connection.commit();
    transactionStarted = false;

    return sendSuccess(res, 201, 'Order placed successfully. Our kitchen has received your order!', {
      order_id: newOrderId,
      user_id: userId,
      customer_name: req.user.name,
      delivery_address: delivery_address.trim(),
      total_amount_pkr: calculatedTotal,
      status: 'Pending',
      items: verifiedLineItems,
    });
  } catch (error) {
    // Safely rollback any active transaction without masking the original error
    if (connection && transactionStarted) {
      try {
        await connection.rollback();
      } catch (rollbackError) {
        console.error('[Order] Transaction rollback failed:', rollbackError.message);
      }
    }
    next(error);
  } finally {
    if (connection) {
      connection.release();
    }
  }
};

// @desc    Get currently logged in customer's order history
// @route   GET /api/orders/my-orders
// @access  Private (Authenticated customer)
const getMyOrders = async (req, res, next) => {
  try {
    const userId = req.user.user_id;

    // Fetch orders placed by this customer
    const [orders] = await pool.execute(`
      SELECT 
        order_id,
        user_id,
        order_date,
        CAST(total_amount AS DECIMAL(10, 2)) AS total_amount,
        status,
        delivery_address
      FROM Orders
      WHERE user_id = ?
      ORDER BY order_date DESC
    `, [userId]);

    // If customer has orders, attach line items for each order
    for (const order of orders) {
      const [items] = await pool.execute(`
        SELECT 
          oi.order_item_id,
          oi.item_id,
          m.name AS item_name,
          oi.quantity,
          CAST(oi.unit_price AS DECIMAL(10, 2)) AS unit_price,
          CAST((oi.quantity * oi.unit_price) AS DECIMAL(10, 2)) AS subtotal
        FROM Order_Items oi
        INNER JOIN Menu_Items m ON oi.item_id = m.item_id
        WHERE oi.order_id = ?
      `, [order.order_id]);

      order.items = items;
    }

    return sendSuccess(res, 200, 'Orders retrieved successfully.', orders);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single order details by ID
// @route   GET /api/orders/:id
// @access  Private (Customer can view own; Admin can view any)
const getOrderById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { user_id, role } = req.user;

    const [orders] = await pool.execute(`
      SELECT 
        o.order_id,
        o.user_id,
        u.name AS customer_name,
        u.email AS customer_email,
        u.phone AS customer_phone,
        o.order_date,
        CAST(o.total_amount AS DECIMAL(10, 2)) AS total_amount,
        o.status,
        o.delivery_address
      FROM Orders o
      INNER JOIN Users u ON o.user_id = u.user_id
      WHERE o.order_id = ?
    `, [id]);

    if (orders.length === 0) {
      return sendError(res, 404, `Order with ID ${id} not found.`);
    }

    const order = orders[0];

    // Authorization: Customers can only view their own order
    if (role !== 'admin' && order.user_id !== user_id) {
      return sendError(res, 403, 'Access denied. You do not have permission to view this order.');
    }

    // Fetch line items
    const [items] = await pool.execute(`
      SELECT 
        oi.order_item_id,
        oi.item_id,
        m.name AS item_name,
        c.category_name,
        oi.quantity,
        CAST(oi.unit_price AS DECIMAL(10, 2)) AS unit_price,
        CAST((oi.quantity * oi.unit_price) AS DECIMAL(10, 2)) AS subtotal
      FROM Order_Items oi
      INNER JOIN Menu_Items m ON oi.item_id = m.item_id
      INNER JOIN Categories c ON m.category_id = c.category_id
      WHERE oi.order_id = ?
    `, [id]);

    order.items = items;

    return sendSuccess(res, 200, 'Order details retrieved successfully.', order);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all orders (Admin queue)
// @route   GET /api/orders
// @access  Private/Admin
const getAllOrders = async (req, res, next) => {
  try {
    const { status } = req.query;

    let sql = `
      SELECT 
        o.order_id,
        o.user_id,
        u.name AS customer_name,
        u.phone AS customer_phone,
        u.email AS customer_email,
        o.order_date,
        CAST(o.total_amount AS DECIMAL(10, 2)) AS total_amount,
        o.status,
        o.delivery_address,
        COUNT(oi.order_item_id) AS item_count
      FROM Orders o
      INNER JOIN Users u ON o.user_id = u.user_id
      LEFT JOIN Order_Items oi ON o.order_id = oi.order_id
    `;

    const params = [];
    if (status) {
      sql += ' WHERE o.status = ?';
      params.push(status);
    }

    sql += ' GROUP BY o.order_id, o.user_id, u.name, u.phone, u.email, o.order_date, o.total_amount, o.status, o.delivery_address';
    sql += ' ORDER BY o.order_date DESC';

    const [orders] = await pool.execute(sql, params);

    return sendSuccess(res, 200, 'All orders retrieved successfully.', orders);
  } catch (error) {
    next(error);
  }
};

// @desc    Update order status
// @route   PATCH /api/orders/:id/status
// @access  Private/Admin
const updateOrderStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['Pending', 'Preparing', 'Ready', 'Delivered', 'Cancelled'];

    if (!status || !validStatuses.includes(status)) {
      return sendError(
        res,
        400,
        `Invalid status. Allowed statuses are: ${validStatuses.join(', ')}`
      );
    }

    const [existing] = await pool.execute(
      'SELECT order_id, status FROM Orders WHERE order_id = ?',
      [id]
    );

    if (existing.length === 0) {
      return sendError(res, 404, `Order with ID ${id} not found.`);
    }

    await pool.execute('UPDATE Orders SET status = ? WHERE order_id = ?', [status, id]);

    return sendSuccess(res, 200, `Order #${id} status updated to "${status}".`, {
      order_id: Number(id),
      previous_status: existing[0].status,
      new_status: status,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
};
