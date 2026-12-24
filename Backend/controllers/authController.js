/**
 * Authentication Controller
 * Handles customer registration, login, and profile fetching.
 */

const bcrypt = require('bcryptjs');
const { pool } = require('../config/db');
const { generateToken } = require('../utils/jwt');
const { sendSuccess, sendError } = require('../utils/responseHelper');

// @desc    Register a new customer
// @route   POST /api/auth/register
// @access  Public
const register = async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body;

    // 1. Validation
    if (!name || !email || !password) {
      return sendError(res, 400, 'Name, email, and password are required.');
    }

    if (password.length < 6) {
      return sendError(res, 400, 'Password must be at least 6 characters long.');
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return sendError(res, 400, 'Please provide a valid email address.');
    }

    // 2. Check if email is already registered
    const [existingUsers] = await pool.execute(
      'SELECT user_id FROM Users WHERE email = ?',
      [email.trim().toLowerCase()]
    );

    if (existingUsers.length > 0) {
      return sendError(res, 409, 'An account with this email already exists.');
    }

    // 3. Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 4. Insert customer (Force role to 'customer' for security)
    const [result] = await pool.execute(
      'INSERT INTO Users (name, email, password, role, phone) VALUES (?, ?, ?, "customer", ?)',
      [name.trim(), email.trim().toLowerCase(), hashedPassword, phone ? phone.trim() : null]
    );

    const newUser = {
      user_id: result.insertId,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      role: 'customer',
      phone: phone ? phone.trim() : null,
    };

    // 5. Generate token
    const token = generateToken(newUser);

    return sendSuccess(res, 201, 'Registration successful. Welcome to Desi Zaika!', {
      token,
      user: newUser,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Authenticate user and get token
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return sendError(res, 400, 'Please provide both email and password.');
    }

    // 1. Find user by email
    const [rows] = await pool.execute(
      'SELECT user_id, name, email, password, role, phone, created_at FROM Users WHERE email = ?',
      [email.trim().toLowerCase()]
    );

    if (rows.length === 0) {
      return sendError(res, 401, 'Invalid email or password.');
    }

    const user = rows[0];

    // 2. Verify password with bcrypt
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return sendError(res, 401, 'Invalid email or password.');
    }

    // 3. Remove password hash from payload
    delete user.password;

    // 4. Generate token
    const token = generateToken(user);

    return sendSuccess(res, 200, 'Login successful.', {
      token,
      user,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get currently logged in user profile
// @route   GET /api/auth/me
// @access  Private (Authenticated users)
const getMe = async (req, res, next) => {
  try {
    return sendSuccess(res, 200, 'User profile retrieved successfully.', {
      user: req.user,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  getMe,
};
