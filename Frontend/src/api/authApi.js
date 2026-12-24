/**
 * Authentication API Service
 */

import api from './axios';

export const loginApi = async (credentials) => {
  return await api.post('/auth/login', credentials);
};

export const registerApi = async (userData) => {
  return await api.post('/auth/register', userData);
};

export const getMeApi = async () => {
  return await api.get('/auth/me');
};
