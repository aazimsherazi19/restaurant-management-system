/**
 * Admin Dashboard Controller
 * Provides executive business statistics, recent order queue, and top-selling analytics in PKR.
 * All metrics use SQL aggregate functions: COUNT(), SUM(), AVG().
 */

const { pool } = require('../config/db');
const { sendSuccess } = require('../utils/responseHelper');

// @desc    Get overall restaurant metrics
// @route   GET /api/dashboard/stats
// @access  Private/Admin
const getDashboardStats = async (req, res, next) => {
  try {
    // 1. Customer count
    const [customerCountRows] = await pool.execute(
      'SELECT COUNT(*) AS total_customers FROM Users WHERE role = "customer"'
    );

    // 2. Menu items count (total and available)
    const [menuCountRows] = await pool.execute(`
      SELECT 
        COUNT(*) AS total_menu_items,
        SUM(CASE WHEN availability = TRUE THEN 1 ELSE 0 END) AS available_items
      FROM Menu_Items
    `);

    // 3. Orders and Revenue metrics
    const [orderMetricsRows] = await pool.execute(`
      SELECT 
        COUNT(order_id) AS total_orders,
        SUM(CASE WHEN status IN ('Pending', 'Preparing') THEN 1 ELSE 0 END) AS pending_orders,
        SUM(CASE WHEN status = 'Delivered' THEN 1 ELSE 0 END) AS delivered_orders,
        SUM(CASE WHEN status = 'Cancelled' THEN 1 ELSE 0 END) AS cancelled_orders,
        COALESCE(SUM(CASE WHEN status = 'Delivered' THEN total_amount ELSE 0 END), 0) AS delivered_revenue_pkr,
        COALESCE(ROUND(AVG(CASE WHEN status = 'Delivered' THEN total_amount ELSE NULL END), 2), 0) AS average_order_value_pkr
      FROM Orders
    `);

    const stats = {
      total_customers: customerCountRows[0].total_customers,
      total_menu_items: menuCountRows[0].total_menu_items,
      available_menu_items: menuCountRows[0].available_items,
      total_orders: orderMetricsRows[0].total_orders,
      pending_orders: orderMetricsRows[0].pending_orders,
      delivered_orders: orderMetricsRows[0].delivered_orders,
      cancelled_orders: orderMetricsRows[0].cancelled_orders,
      delivered_revenue_pkr: parseFloat(orderMetricsRows[0].delivered_revenue_pkr),
      average_order_value_pkr: parseFloat(orderMetricsRows[0].average_order_value_pkr),
    };

    return sendSuccess(res, 200, 'Dashboard statistics retrieved successfully.', stats);
  } catch (error) {
    next(error);
  }
};

// @desc    Get recent 5 orders for quick review
// @route   GET /api/dashboard/recent-orders
// @access  Private/Admin
const getRecentOrders = async (req, res, next) => {
  try {
    const [orders] = await pool.execute(`
      SELECT 
        o.order_id,
        o.user_id,
        u.name AS customer_name,
        u.phone AS customer_phone,
        o.order_date,
        CAST(o.total_amount AS DECIMAL(10, 2)) AS total_amount_pkr,
        o.status,
        o.delivery_address
      FROM Orders o
      INNER JOIN Users u ON o.user_id = u.user_id
      ORDER BY o.order_date DESC
      LIMIT 5
    `);

    return sendSuccess(res, 200, 'Recent orders retrieved successfully.', orders);
  } catch (error) {
    next(error);
  }
};

// @desc    Get best-selling Pakistani dishes by total units sold
// @route   GET /api/dashboard/top-selling-items
// @access  Private/Admin
const getTopSellingItems = async (req, res, next) => {
  try {
    const [topItems] = await pool.execute(`
      SELECT 
        m.item_id,
        m.name AS dish_name,
        c.category_name,
        CAST(m.price AS DECIMAL(10, 2)) AS current_price_pkr,
        SUM(oi.quantity) AS total_units_sold,
        CAST(SUM(oi.quantity * oi.unit_price) AS DECIMAL(10, 2)) AS total_revenue_pkr
      FROM Order_Items oi
      INNER JOIN Menu_Items m ON oi.item_id = m.item_id
      INNER JOIN Categories c ON m.category_id = c.category_id
      INNER JOIN Orders o ON oi.order_id = o.order_id
      WHERE o.status != 'Cancelled'
      GROUP BY m.item_id, m.name, c.category_name, m.price
      ORDER BY total_units_sold DESC
      LIMIT 5
    `);

    return sendSuccess(res, 200, 'Top selling dishes retrieved successfully.', topItems);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats,
  getRecentOrders,
  getTopSellingItems,
};
