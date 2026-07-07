import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8081/api';

const api = axios.create({ baseURL: BASE_URL });

// Attach JWT to every request if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authService = {
  login:    (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
};

export const productService = {
  search: (q) => api.get(`/products/search?q=${encodeURIComponent(q)}`),
  getHistory: (productId) => api.get(`/products/history/${productId}`),
};

export const wishlistService = {
  get:    ()     => api.get('/wishlist'),
  add:    (body) => api.post('/wishlist', body),
  remove: (id)   => api.delete(`/wishlist/${id}`),
};

export const chatService = {
  getHistory:  ()    => api.get('/chat/history'),
  sendMessage: (msg) => api.post('/chat/message', { message: msg }),
};

export const userService = {
  getProfile:     ()         => api.get('/user/profile'),
  updateProfile:  (data)     => api.put('/user/profile', data),
  changePassword: (data)     => api.put('/user/password', data),
  getSettings:    ()         => api.get('/user/settings'),
  updateSettings: (data)     => api.put('/user/settings', data),
};

export const alertService = {
  getAlerts:   ()      => api.get('/alerts'),
  createAlert: (data)  => api.post('/alerts', data),
  deleteAlert: (id)    => api.delete(`/alerts/${id}`),
};

export const recommendationService = {
  get: () => api.get('/recommendations'),
};

export const adminService = {
  getUsers:   ()   => api.get('/admin/users'),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  getStats:   ()   => api.get('/admin/stats'),
};

export default api;
