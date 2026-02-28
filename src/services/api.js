import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
api.interceptors.response.use(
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

// Auth API
export const authAPI = {
  login: (email, password) => 
    api.post('/auth/login', { email, password }),
  register: (data) => 
    api.post('/auth/register', data),
};

// Users API
export const usersAPI = {
  getAll: () => api.get('/users'),
  getById: (id) => api.get(`/users/${id}`),
  update: (id, data) => api.put(`/users/${id}`, data),
  getTrainers: () => api.get('/users/trainers'),
  getClients: () => api.get('/users/clients'),
  getActiveClientsCount: () => api.get('/users/stats/clients-count'),
  getActiveTrainersCount: () => api.get('/users/stats/trainers-count'),
};

// Attendance API
export const attendanceAPI = {
  markAttendance: (data) => api.post('/attendance/mark', data),
  getClientAttendance: (clientId) => api.get(`/attendance/client/${clientId}`),
  getTodayStats: () => api.get('/attendance/today-stats'),
  getAtRiskClients: () => api.get('/attendance/at-risk-clients'),
};

// Weight Logs API
export const weightLogsAPI = {
  logWeight: (weight) => api.post('/weight-logs', { weight: weight }),
  getMyLogs: () => api.get('/weight-logs/my-logs'),
  getClientLogs: (clientId) => api.get(`/weight-logs/client/${clientId}`),
  getPrediction: (userId) => api.get(`/weight-logs/prediction/${userId}`),
};

// QR Code API
export const qrAPI = {
  generate: (userId) => api.get(`/qr/generate?userId=${userId}`),
  validate: (token, userId) => api.get(`/qr/validate/${token}?userId=${userId}`),
};

export default api;
