import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

export const productsAPI = {
  getAll: (params) => api.get('/products', { params }),
  getById: (id) => api.get(`/products/${id}`),
  create: (data) => api.post('/products', data),
  update: (id, data) => api.put(`/products/${id}`, data),
  delete: (id) => api.delete(`/products/${id}`),
  getCategories: () => api.get('/products/categories/list'),
}

export const cartAPI = {
  get: () => api.get('/cart'),
  add: (productId, quantity) => api.post('/cart', { productId, quantity }),
  update: (itemId, quantity) => api.put(`/cart/${itemId}`, { quantity }),
  remove: (itemId) => api.delete(`/cart/${itemId}`),
  clear: () => api.delete('/cart'),
}

export const ordersAPI = {
  getAll: () => api.get('/orders'),
  getById: (id) => api.get(`/orders/${id}`),
  create: (data) => api.post('/orders', data),
  initializePayment: (id) => api.post(`/orders/${id}/payment`),
  verifyPayment: (id) => api.post(`/orders/${id}/verify`),
  approve: (id) => api.put(`/orders/${id}/approve`),
  ship: (id) => api.put(`/orders/${id}/ship`),
  cancel: (id) => api.put(`/orders/${id}/cancel`),
}

export const commentsAPI = {
  getByProduct: (productId) => api.get(`/comments/product/${productId}`),
  create: (data) => api.post('/comments', data),
  reply: (id, reply) => api.post(`/comments/${id}/reply`, { reply }),
  approve: (id) => api.put(`/comments/${id}/approve`),
  delete: (id) => api.delete(`/comments/${id}`),
}

export const reportsAPI = {
  getDaily: (params) => api.get('/reports/daily', { params }),
  getSales: (params) => api.get('/reports/sales', { params }),
  getTopProducts: (params) => api.get('/reports/top-products', { params }),
  generateDaily: () => api.post('/reports/generate-daily'),
}

export const usersAPI = {
  getAll: (params) => api.get('/users', { params }),
  getById: (id) => api.get(`/users/${id}`),
  create: (data) => api.post('/users', data),
  update: (id, data) => api.put(`/users/${id}`, data),
  delete: (id) => api.delete(`/users/${id}`),
  getActivity: (id) => api.get(`/users/${id}/activity`),
}

export const trackingAPI = {
  get: (trackingNumber) => api.get(`/tracking/${trackingNumber}`),
  update: (trackingNumber, data) => api.put(`/tracking/${trackingNumber}`, data),
}

export default api


