/**
 * Authentication & Authorization Middleware
 * Protects private routes using JWT and enforces role-based access control.
 */

const jwt = require('jsonwebtoken');
const { pool } = require('../config/db');
const { getJwtSecret } = require('../utils/jwt');
const { sendError } = require('../utils/responseHelper');

// Verifies JWT token and attaches authenticated user to req.user
const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer ')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return sendError(res, 401, 'Access denied. Authentication token missing.');
  }

  try {
    const decoded = jwt.verify(token, getJwtSecret());

    // Fetch user details from database to ensure user still exists and role is fresh
    const [rows] = await pool.execute(
      'SELECT user_id, name, email, role, phone, created_at FROM Users WHERE user_id = ?',
      [decoded.user_id]
    );

    if (rows.length === 0) {
      return sendError(res, 401, 'User associated with this token no longer exists.');
    }

    req.user = rows[0];
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return sendError(res, 401, 'Token has expired. Please log in again.');
    }
    if (error.message === 'JWT_SECRET environment variable is required.') {
      return next(error);
    }
    return sendError(res, 401, 'Invalid authentication token.');
  }
};

// Enforces admin role check
const adminOnly = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return sendError(res, 403, 'Access denied. Administrator privileges required.');
  }
  next();
};

module.exports = {
  protect,
  adminOnly,
};
