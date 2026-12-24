/**
 * Menu API Service
 */

import api from './axios';

export const getMenuApi = async (params = {}) => {
  return await api.get('/menu', { params });
};

export const getMenuItemByIdApi = async (id) => {
  return await api.get(`/menu/${id}`);
};

export const getMenuByCategoryApi = async (categoryId) => {
  return await api.get(`/menu/category/${categoryId}`);
};

export const addMenuItemApi = async (itemData) => {
  return await api.post('/menu', itemData);
};

export const updateMenuItemApi = async (id, itemData) => {
  return await api.put(`/menu/${id}`, itemData);
};

export const toggleAvailabilityApi = async (id, availability) => {
  return await api.patch(`/menu/${id}/availability`, { availability });
};

export const deleteMenuItemApi = async (id) => {
  return await api.delete(`/menu/${id}`);
};
