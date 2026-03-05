import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth Services
export const authService = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (email, password) => apiClient.post('/auth/login', { email, password }),
  getMe: () => apiClient.get('/auth/me'),
  updateProfile: (data) => apiClient.put('/auth/profile', data),
  verifyPhone: (phone, code) => apiClient.post('/auth/verify-phone', { phone, code }),
  logout: () => apiClient.post('/auth/logout')
};

// Ride Services
export const rideService = {
  requestRide: (data) => apiClient.post('/rides/request', data),
  getAvailableDrivers: (latitude, longitude, vehicleType) => 
    apiClient.get('/rides/available-drivers', {
      params: { latitude, longitude, vehicleType }
    }),
  acceptRide: (rideId) => apiClient.put(`/rides/${rideId}/accept`),
  getRideDetails: (rideId) => apiClient.get(`/rides/${rideId}`),
  completeRide: (rideId, data) => apiClient.put(`/rides/${rideId}/complete`, data),
  getUserRides: (page = 1, limit = 10, status = null) => 
    apiClient.get('/rides/my-rides', {
      params: { page, limit, status }
    }),
  cancelRide: (rideId, reason) => apiClient.put(`/rides/${rideId}/cancel`, { reason })
};

// Food Services
export const foodService = {
  getRestaurants: () => apiClient.get('/food/restaurants'),
  placeOrder: (data) => apiClient.post('/food/order', data),
  getOrders: () => apiClient.get('/food/orders')
};

// Shop Services
export const shopService = {
  getProducts: () => apiClient.get('/shop/products'),
  placeOrder: (data) => apiClient.post('/shop/order', data),
  getOrders: () => apiClient.get('/shop/orders')
};

// Payment Services
export const paymentService = {
  processPayment: (data) => apiClient.post('/payments', data),
  getPaymentDetails: (transactionId) => apiClient.get(`/payments/${transactionId}`),
  getTransactions: () => apiClient.get('/payments/user/transactions')
};

// Rating Services
export const ratingService = {
  createRating: (data) => apiClient.post('/ratings', data),
  getUserRatings: (userId) => apiClient.get(`/ratings/user/${userId}`)
};

// User Services
export const userService = {
  getProfile: (userId) => apiClient.get(`/users/${userId}`),
  updateProfile: (userId, data) => apiClient.put(`/users/${userId}`, data),
  verifyDriver: (userId, data) => apiClient.post(`/users/${userId}/verify-driver`, data)
};

export default apiClient;
