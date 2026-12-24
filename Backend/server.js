/**
 * Desi Zaika Restaurant Management System
 * Main Express Application Server
 * Database: MySQL (restaurant_db)
 * Currency: Pakistani Rupees (PKR)
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { testConnection } = require('./config/db');

// Route Imports
const authRoutes = require('./routes/authRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const menuRoutes = require('./routes/menuRoutes');
const orderRoutes = require('./routes/orderRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');

// Error Middleware Imports
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const isProduction = process.env.NODE_ENV === 'production';

// Validate required production configuration early
if (isProduction && (!process.env.JWT_SECRET || !process.env.JWT_SECRET.trim())) {
  console.error('❌ Fatal configuration error: JWT_SECRET environment variable must be set in production.');
  process.exit(1);
}

if (!isProduction && (!process.env.JWT_SECRET || !process.env.JWT_SECRET.trim())) {
  console.warn('⚠️ Warning: JWT_SECRET is not set. Authentication endpoints will fail until JWT_SECRET is configured in .env.');
}

const normalizeOrigin = (value) => value.trim().replace(/\/+$/, '');

const configuredOrigins = (process.env.FRONTEND_URL || '')
  .split(',')
  .map(normalizeOrigin)
  .filter(Boolean);

const devOrigins = isProduction
  ? []
  : [
      'http://localhost:5173',
      'http://localhost:3000',
      'http://127.0.0.1:5173',
    ];

const allowedOrigins = Array.from(new Set([...configuredOrigins, ...devOrigins]));

if (isProduction && configuredOrigins.length === 0) {
  console.warn('⚠️ Warning: FRONTEND_URL is not set in production. Browser cross-origin requests will be rejected.');
}

const app = express();

// Global Middleware
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g. mobile apps, curl, Postman, server health checks)
      if (!origin) {
        return callback(null, true);
      }

      const normalizedOrigin = normalizeOrigin(origin);
      if (allowedOrigins.includes(normalizedOrigin)) {
        return callback(null, true);
      }

      const corsError = new Error('Origin not allowed by CORS policy.');
      corsError.statusCode = 403;
      return callback(corsError);
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root Health Check Route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to Desi Zaika Restaurant API (PKR)',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      categories: '/api/categories',
      menu: '/api/menu',
      orders: '/api/orders',
      dashboard: '/api/dashboard',
    },
  });
});

// API Routes Mounting
app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Error Handling Middleware
app.use(notFound);
app.use(errorHandler);

// Server Startup
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  // Test MySQL connection on boot
  await testConnection();

  app.listen(PORT, () => {
    console.log(`=======================================================`);
    console.log(`🚀 Desi Zaika Backend Server Running on Port ${PORT}`);
    console.log(`🌐 API Base URL: http://localhost:${PORT}`);
    console.log(`💵 Currency: Pakistani Rupees (PKR)`);
    console.log(`=======================================================`);
  });
};

startServer();

module.exports = app;
