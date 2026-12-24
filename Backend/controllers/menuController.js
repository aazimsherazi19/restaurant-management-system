/**
 * Menu Controller
 * Manages dishes and beverages for Desi Zaika Restaurant.
 * Prices are strictly numeric PKR values.
 */

const { pool } = require('../config/db');
const { sendSuccess, sendError } = require('../utils/responseHelper');

// @desc    Get all menu items with category names
// @route   GET /api/menu
// @access  Public
const getAllMenuItems = async (req, res, next) => {
  try {
    const { available_only } = req.query;

    let sql = `
      SELECT 
        m.item_id,
        m.category_id,
        c.category_name,
        m.name,
        m.description,
        CAST(m.price AS DECIMAL(10, 2)) AS price,
        m.availability,
        m.created_at
      FROM Menu_Items m
      INNER JOIN Categories c ON m.category_id = c.category_id
    `;

    const params = [];
    if (available_only === 'true') {
      sql += ' WHERE m.availability = TRUE';
    }

    sql += ' ORDER BY m.category_id ASC, m.price ASC';

    const [items] = await pool.execute(sql, params);

    return sendSuccess(res, 200, 'Menu items retrieved successfully.', items);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single menu item by ID
// @route   GET /api/menu/:id
// @access  Public
const getMenuItemById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const [items] = await pool.execute(`
      SELECT 
        m.item_id,
        m.category_id,
        c.category_name,
        m.name,
        m.description,
        CAST(m.price AS DECIMAL(10, 2)) AS price,
        m.availability,
        m.created_at
      FROM Menu_Items m
      INNER JOIN Categories c ON m.category_id = c.category_id
      WHERE m.item_id = ?
    `, [id]);

    if (items.length === 0) {
      return sendError(res, 404, `Menu item with ID ${id} not found.`);
    }

    return sendSuccess(res, 200, 'Menu item retrieved successfully.', items[0]);
  } catch (error) {
    next(error);
  }
};

// @desc    Get menu items by category ID
// @route   GET /api/menu/category/:categoryId
// @access  Public
const getMenuItemsByCategory = async (req, res, next) => {
  try {
    const { categoryId } = req.params;

    // Check if category exists
    const [categories] = await pool.execute(
      'SELECT category_id, category_name FROM Categories WHERE category_id = ?',
      [categoryId]
    );

    if (categories.length === 0) {
      return sendError(res, 404, `Category with ID ${categoryId} not found.`);
    }

    const [items] = await pool.execute(`
      SELECT 
        m.item_id,
        m.category_id,
        c.category_name,
        m.name,
        m.description,
        CAST(m.price AS DECIMAL(10, 2)) AS price,
        m.availability,
        m.created_at
      FROM Menu_Items m
      INNER JOIN Categories c ON m.category_id = c.category_id
      WHERE m.category_id = ?
      ORDER BY m.price ASC
    `, [categoryId]);

    return sendSuccess(res, 200, `Items for category "${categories[0].category_name}" retrieved.`, {
      category: categories[0],
      items,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add a new menu item
// @route   POST /api/menu
// @access  Private/Admin
const addMenuItem = async (req, res, next) => {
  try {
    const { category_id, name, description, price, availability } = req.body;

    // Validation
    if (!category_id || !name || price === undefined || price === null) {
      return sendError(res, 400, 'Category ID, name, and price are required.');
    }

    const numericPrice = parseFloat(price);
    if (isNaN(numericPrice) || numericPrice < 0) {
      return sendError(res, 400, 'Price must be a valid positive number in PKR.');
    }

    // Verify category exists
    const [categories] = await pool.execute(
      'SELECT category_id, category_name FROM Categories WHERE category_id = ?',
      [category_id]
    );

    if (categories.length === 0) {
      return sendError(res, 404, `Category with ID ${category_id} does not exist.`);
    }

    const isAvailable = availability !== undefined ? Boolean(availability) : true;

    const [result] = await pool.execute(`
      INSERT INTO Menu_Items (category_id, name, description, price, availability)
      VALUES (?, ?, ?, ?, ?)
    `, [category_id, name.trim(), description ? description.trim() : null, numericPrice, isAvailable]);

    return sendSuccess(res, 201, 'Menu item added successfully.', {
      item_id: result.insertId,
      category_id: Number(category_id),
      category_name: categories[0].category_name,
      name: name.trim(),
      description: description ? description.trim() : null,
      price: numericPrice,
      availability: isAvailable,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update menu item details
// @route   PUT /api/menu/:id
// @access  Private/Admin
const updateMenuItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { category_id, name, description, price, availability } = req.body;

    // Check if item exists
    const [existing] = await pool.execute(
      'SELECT * FROM Menu_Items WHERE item_id = ?',
      [id]
    );

    if (existing.length === 0) {
      return sendError(res, 404, `Menu item with ID ${id} not found.`);
    }

    const currentItem = existing[0];

    // If category_id changed, verify it exists
    let targetCategoryId = currentItem.category_id;
    if (category_id && category_id !== currentItem.category_id) {
      const [categories] = await pool.execute(
        'SELECT category_id FROM Categories WHERE category_id = ?',
        [category_id]
      );
      if (categories.length === 0) {
        return sendError(res, 404, `Category with ID ${category_id} does not exist.`);
      }
      targetCategoryId = category_id;
    }

    let targetPrice = currentItem.price;
    if (price !== undefined && price !== null) {
      const numericPrice = parseFloat(price);
      if (isNaN(numericPrice) || numericPrice < 0) {
        return sendError(res, 400, 'Price must be a valid positive number in PKR.');
      }
      targetPrice = numericPrice;
    }

    const targetName = name ? name.trim() : currentItem.name;
    const targetDesc = description !== undefined ? description : currentItem.description;
    const targetAvailability = availability !== undefined ? Boolean(availability) : currentItem.availability;

    await pool.execute(`
      UPDATE Menu_Items 
      SET category_id = ?, name = ?, description = ?, price = ?, availability = ?
      WHERE item_id = ?
    `, [targetCategoryId, targetName, targetDesc, targetPrice, targetAvailability, id]);

    return sendSuccess(res, 200, 'Menu item updated successfully.', {
      item_id: Number(id),
      category_id: targetCategoryId,
      name: targetName,
      description: targetDesc,
      price: targetPrice,
      availability: targetAvailability,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle menu item availability
// @route   PATCH /api/menu/:id/availability
// @access  Private/Admin
const toggleItemAvailability = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { availability } = req.body;

    const [existing] = await pool.execute(
      'SELECT item_id, name, availability FROM Menu_Items WHERE item_id = ?',
      [id]
    );

    if (existing.length === 0) {
      return sendError(res, 404, `Menu item with ID ${id} not found.`);
    }

    // If availability explicitly passed in body, use it; otherwise toggle current boolean
    const newAvailability = availability !== undefined
      ? Boolean(availability)
      : !existing[0].availability;

    await pool.execute(
      'UPDATE Menu_Items SET availability = ? WHERE item_id = ?',
      [newAvailability, id]
    );

    return sendSuccess(res, 200, `Item availability updated to ${newAvailability ? 'In Stock' : 'Out of Stock'}.`, {
      item_id: Number(id),
      name: existing[0].name,
      availability: newAvailability,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a menu item (Prevent if referenced in orders)
// @route   DELETE /api/menu/:id
// @access  Private/Admin
const deleteMenuItem = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Check item exists
    const [existing] = await pool.execute(
      'SELECT item_id, name FROM Menu_Items WHERE item_id = ?',
      [id]
    );

    if (existing.length === 0) {
      return sendError(res, 404, `Menu item with ID ${id} not found.`);
    }

    // Check referential integrity with Order_Items
    const [orders] = await pool.execute(
      'SELECT COUNT(*) AS orderCount FROM Order_Items WHERE item_id = ?',
      [id]
    );

    if (orders[0].orderCount > 0) {
      return sendError(
        res,
        400,
        `Cannot delete "${existing[0].name}". It exists in ${orders[0].orderCount} historical order(s). To remove it from the menu without corrupting order history, toggle its availability to "Out of Stock".`
      );
    }

    await pool.execute('DELETE FROM Menu_Items WHERE item_id = ?', [id]);

    return sendSuccess(res, 200, `Menu item "${existing[0].name}" deleted successfully.`);
  } catch (error) {
    if (error.code === 'ER_ROW_IS_REFERENCED_2') {
      return sendError(res, 400, 'Cannot delete item because it is referenced in past customer orders.');
    }
    next(error);
  }
};

module.exports = {
  getAllMenuItems,
  getMenuItemById,
  getMenuItemsByCategory,
  addMenuItem,
  updateMenuItem,
  toggleItemAvailability,
  deleteMenuItem,
};
