import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Tạo axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Thêm token vào header nếu có
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Export API functions
export const authAPI = {
  login: (username, password) =>
    api.post('/auth/login', { username, password }),
  verify: () =>
    api.post('/auth/verify')
};

export const customerAPI = {
  getAll: () =>
    api.get('/customers'),
  getById: (id) =>
    api.get(`/customers/${id}`),
  search: (query) =>
    api.get(`/customers/search/${query}`),
  create: (data) =>
    api.post('/customers', data),
  update: (id, data) =>
    api.patch(`/customers/${id}`, data),
  delete: (id) =>
    api.delete(`/customers/${id}`)
};

export const bookingAPI = {
  getAll: (params) =>
    api.get('/bookings', { params }),
  getByDate: (date) =>
    api.get('/bookings', { params: { date } }),
  create: (data) =>
    api.post('/bookings', data),
  update: (id, data) =>
    api.patch(`/bookings/${id}`, data),
  updateStatus: (id, status) =>
    api.patch(`/bookings/${id}/status`, { status }),
  delete: (id) =>
    api.delete(`/bookings/${id}`)
};

export const serviceAPI = {
  getAll: () =>
    api.get('/services'),
  create: (data) =>
    api.post('/services', data),
  update: (id, data) =>
    api.patch(`/services/${id}`, data)
};

export const staffAPI = {
  getAll: () =>
    api.get('/staff'),
  create: (data) =>
    api.post('/staff', data)
};

export const dashboardAPI = {
  getStats: (date) =>
    api.get('/dashboard', { params: { date } })
};

export default api;
