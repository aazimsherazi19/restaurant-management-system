/**
 * Dashboard Routes (Admin Only)
 */

const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getRecentOrders,
  getTopSellingItems,
} = require('../controllers/dashboardController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// All dashboard endpoints require admin authentication
router.use(protect, adminOnly);

router.get('/stats', getDashboardStats);
router.get('/recent-orders', getRecentOrders);
router.get('/top-selling-items', getTopSellingItems);

module.exports = router;
