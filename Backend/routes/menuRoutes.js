/**
 * Menu Routes
 */

const express = require('express');
const router = express.Router();
const {
  getAllMenuItems,
  getMenuItemById,
  getMenuItemsByCategory,
  addMenuItem,
  updateMenuItem,
  toggleItemAvailability,
  deleteMenuItem,
} = require('../controllers/menuController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/', getAllMenuItems);
router.get('/category/:categoryId', getMenuItemsByCategory);
router.get('/:id', getMenuItemById);

router.post('/', protect, adminOnly, addMenuItem);
router.put('/:id', protect, adminOnly, updateMenuItem);
router.patch('/:id/availability', protect, adminOnly, toggleItemAvailability);
router.delete('/:id', protect, adminOnly, deleteMenuItem);

module.exports = router;
