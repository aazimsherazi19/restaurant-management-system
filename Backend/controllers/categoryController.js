/**
 * Category Controller
 * Manages food & beverage categories for Desi Zaika Restaurant.
 */

const { pool } = require('../config/db');
const { sendSuccess, sendError } = require('../utils/responseHelper');

// @desc    Get all categories
// @route   GET /api/categories
// @access  Public
const getAllCategories = async (req, res, next) => {
  try {
    const [categories] = await pool.execute(`
      SELECT 
        c.category_id, 
        c.category_name, 
        c.created_at,
        COUNT(m.item_id) AS item_count
      FROM Categories c
      LEFT JOIN Menu_Items m ON c.category_id = m.category_id
      GROUP BY c.category_id, c.category_name, c.created_at
      ORDER BY c.category_id ASC
    `);

    return sendSuccess(res, 200, 'Categories retrieved successfully.', categories);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new category
// @route   POST /api/categories
// @access  Private/Admin
const createCategory = async (req, res, next) => {
  try {
    const { category_name } = req.body;

    if (!category_name || category_name.trim() === '') {
      return sendError(res, 400, 'Category name is required.');
    }

    const trimmedName = category_name.trim();

    // Check if category already exists
    const [existing] = await pool.execute(
      'SELECT category_id FROM Categories WHERE category_name = ?',
      [trimmedName]
    );

    if (existing.length > 0) {
      return sendError(res, 409, `Category "${trimmedName}" already exists.`);
    }

    const [result] = await pool.execute(
      'INSERT INTO Categories (category_name) VALUES (?)',
      [trimmedName]
    );

    return sendSuccess(res, 201, 'Category created successfully.', {
      category_id: result.insertId,
      category_name: trimmedName,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update category name
// @route   PUT /api/categories/:id
// @access  Private/Admin
const updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { category_name } = req.body;

    if (!category_name || category_name.trim() === '') {
      return sendError(res, 400, 'Category name is required.');
    }

    const trimmedName = category_name.trim();

    // Check if category exists
    const [existing] = await pool.execute(
      'SELECT category_id FROM Categories WHERE category_id = ?',
      [id]
    );

    if (existing.length === 0) {
      return sendError(res, 404, `Category with ID ${id} not found.`);
    }

    // Check for duplicate name
    const [duplicate] = await pool.execute(
      'SELECT category_id FROM Categories WHERE category_name = ? AND category_id != ?',
      [trimmedName, id]
    );

    if (duplicate.length > 0) {
      return sendError(res, 409, `Another category named "${trimmedName}" already exists.`);
    }

    await pool.execute(
      'UPDATE Categories SET category_name = ? WHERE category_id = ?',
      [trimmedName, id]
    );

    return sendSuccess(res, 200, 'Category updated successfully.', {
      category_id: Number(id),
      category_name: trimmedName,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a category (only if it has no associated menu items)
// @route   DELETE /api/categories/:id
// @access  Private/Admin
const deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;

    // 1. Check if category exists
    const [categories] = await pool.execute(
      'SELECT category_id, category_name FROM Categories WHERE category_id = ?',
      [id]
    );

    if (categories.length === 0) {
      return sendError(res, 404, `Category with ID ${id} not found.`);
    }

    // 2. Check if category contains any menu items (Referential Integrity check)
    const [items] = await pool.execute(
      'SELECT COUNT(*) AS itemCount FROM Menu_Items WHERE category_id = ?',
      [id]
    );

    if (items[0].itemCount > 0) {
      return sendError(
        res,
        400,
        `Cannot delete category "${categories[0].category_name}". It currently contains ${items[0].itemCount} menu item(s). Reassign or delete those items first.`
      );
    }

    // 3. Delete category
    await pool.execute('DELETE FROM Categories WHERE category_id = ?', [id]);

    return sendSuccess(res, 200, `Category "${categories[0].category_name}" deleted successfully.`);
  } catch (error) {
    // Handle foreign key constraint error gracefully if caught by MySQL
    if (error.code === 'ER_ROW_IS_REFERENCED_2') {
      return sendError(res, 400, 'Cannot delete category because it is referenced by existing menu items.');
    }
    next(error);
  }
};

module.exports = {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
};
