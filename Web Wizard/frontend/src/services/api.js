import axios from 'axios';

// Create axios instance with base URL
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5001/api',
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getCurrentUser: () => api.get('/auth/me'),
};

export const eventsAPI = {
  getAll: () => api.get('/events'),
  getById: (id) => api.get(`/events/${id}`),
  create: (eventData) => api.post('/events', eventData),
  update: (id, eventData) => api.put(`/events/${id}`, eventData),
  delete: (id) => api.delete(`/events/${id}`),
  getMyEvents: () => api.get('/events/admin/my-events'),
};

export const registrationsAPI = {
  getMyRegistrations: () => api.get('/registrations/my-registrations'),
  registerForEvent: (eventId) => api.post(`/registrations/register/${eventId}`),
  cancelRegistration: (eventId) => api.delete(`/registrations/cancel/${eventId}`),
  getEventParticipants: (eventId) => api.get(`/registrations/event/${eventId}`),
};

export default api;
