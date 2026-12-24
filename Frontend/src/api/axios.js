/**
 * Centralized Axios Instance
 * Reads base URL from VITE_API_URL and automatically attaches JWT token.
 */

import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request Interceptor: Attach JWT Token from localStorage
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Standardize Error Messages
api.interceptors.response.use(
  (response) => response.data, // Automatically unpacks response.data from axios
  (error) => {
    // If backend returned a standardized { success: false, message: ... } response
    const customMessage =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      'An unexpected error occurred. Please check your network or try again.';

    // If 401 Unauthorized occurs on protected routes (expired or invalid token)
    if (error.response?.status === 401 && !error.config.url.includes('/auth/login')) {
      // Clear invalid token from localStorage
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }

    return Promise.reject(new Error(customMessage));
  }
);

export default api;
