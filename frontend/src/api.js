import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Sneakers API
export const getAllSneakers = () => axios.get(`${API_URL}/sneakers`);
export const getFeaturedSneakers = () => axios.get(`${API_URL}/sneakers/featured`);
export const getSneakerById = (id) => axios.get(`${API_URL}/sneakers/${id}`);
export const createSneaker = (data, token) => axios.post(`${API_URL}/sneakers`, data, {
  headers: { Authorization: `Bearer ${token}` }
});
export const updateSneaker = (id, data, token) => axios.put(`${API_URL}/sneakers/${id}`, data, {
  headers: { Authorization: `Bearer ${token}` }
});
export const deleteSneaker = (id, token) => axios.delete(`${API_URL}/sneakers/${id}`, {
  headers: { Authorization: `Bearer ${token}` }
});

// Orders API
export const getAllOrders = (token) => axios.get(`${API_URL}/orders`, {
  headers: { Authorization: `Bearer ${token}` }
});
export const getOrderById = (id) => axios.get(`${API_URL}/orders/${id}`);
export const createOrder = (data) => axios.post(`${API_URL}/orders`, data);
export const updateOrderStatus = (id, status, token) => axios.put(`${API_URL}/orders/${id}/status`, { status }, {
  headers: { Authorization: `Bearer ${token}` }
});
export const deleteOrder = (id, token) => axios.delete(`${API_URL}/orders/${id}`, {
  headers: { Authorization: `Bearer ${token}` }
});

// Admin API
export const adminLogin = (credentials) => axios.post(`${API_URL}/admin/login`, credentials);
export const adminRegister = (data) => axios.post(`${API_URL}/admin/register`, data);
export const getAdminProfile = (token) => axios.get(`${API_URL}/admin/profile`, {
  headers: { Authorization: `Bearer ${token}` }
});
