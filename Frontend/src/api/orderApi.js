/**
 * Order API Service
 */

import api from './axios';

export const createOrderApi = async (orderData) => {
  return await api.post('/orders', orderData);
};

export const getMyOrdersApi = async () => {
  return await api.get('/orders/my-orders');
};

export const getOrderByIdApi = async (id) => {
  return await api.get(`/orders/${id}`);
};

export const getAllOrdersApi = async (status = '') => {
  const params = status ? { status } : {};
  return await api.get('/orders', { params });
};

export const updateOrderStatusApi = async (id, status) => {
  return await api.patch(`/orders/${id}/status`, { status });
};
