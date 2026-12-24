/**
 * Category API Service
 */

import api from './axios';

export const getCategoriesApi = async () => {
  return await api.get('/categories');
};

export const createCategoryApi = async (categoryData) => {
  return await api.post('/categories', categoryData);
};

export const updateCategoryApi = async (id, categoryData) => {
  return await api.put(`/categories/${id}`, categoryData);
};

export const deleteCategoryApi = async (id) => {
  return await api.delete(`/categories/${id}`);
};
