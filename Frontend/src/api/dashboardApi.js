/**
 * Admin Dashboard API Service
 */

import api from './axios';

export const getDashboardStatsApi = async () => {
  return await api.get('/dashboard/stats');
};

export const getRecentOrdersApi = async () => {
  return await api.get('/dashboard/recent-orders');
};

export const getTopSellingItemsApi = async () => {
  return await api.get('/dashboard/top-selling-items');
};
