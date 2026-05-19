import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (data) => API.post('/auth/login', data),
  register: (data) => API.post('/auth/register', data),
  getProfile: () => API.get('/auth/profile'),
  updateProfile: (data) => API.put('/auth/profile', data),
};

export const productAPI = {
  getAll: (params) => API.get('/products', { params }),
  getOne: (id) => API.get(`/products/${id}`),
  getSimilar: (id) => API.get(`/products/${id}/similar`),
  create: (data) => API.post('/products', data),
  update: (id, data) => API.put(`/products/${id}`, data),
  delete: (id) => API.delete(`/products/${id}`),
};

export const orderAPI = {
  create: (data) => API.post('/orders', data),
  getMy: () => API.get('/orders/my'),
  getOne: (id) => API.get(`/orders/${id}`),
  getAll: (params) => API.get('/orders/all', { params }),
  updateStatus: (id, data) => API.put(`/orders/${id}/status`, data),
};

export const shippingAPI = {
  getRates: () => API.get('/shipping'),
  getAllRates: () => API.get('/shipping/all'),
  createOrUpdate: (data) => API.post('/shipping', data),
  delete: (id) => API.delete(`/shipping/${id}`),
};

export const paymentAPI = {
  getInfo: () => API.get('/payment'),
  update: (data) => API.put('/payment', data),
};

export const reviewAPI = {
  create: (data) => API.post('/reviews', data),
  getForProduct: (id) => API.get(`/reviews/product/${id}`),
};

export const userAPI = {
  getAll: () => API.get('/users'),
  toggleBlock: (id) => API.put(`/users/${id}/block`),
  delete: (id) => API.delete(`/users/${id}`),
};

export const wishlistAPI = {
  get: () => API.get('/wishlist'),
  add: (id) => API.post(`/wishlist/${id}`),
  remove: (id) => API.delete(`/wishlist/${id}`),
};

export const statsAPI = {
  get: () => API.get('/stats'),
};

export default API;
