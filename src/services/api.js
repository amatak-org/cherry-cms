import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('cherry_cms_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('cherry_cms_token');
      localStorage.removeItem('cherry_cms_user');
      window.location.href = '/login';
    }
    return Promise.reject(error.response?.data || error);
  }
);

// Content Types
export const contentTypes = {
  getAll: () => api.get('/content-types'),
  getById: (id) => api.get(`/content-types/${id}`),
  create: (data) => api.post('/content-types', data),
  update: (id, data) => api.put(`/content-types/${id}`, data),
  delete: (id) => api.delete(`/content-types/${id}`),
};

// Content Entries
export const contentEntries = {
  getAll: (contentTypeId, params) => 
    api.get(`/content/${contentTypeId}/entries`, { params }),
  getById: (id) => api.get(`/content/entries/${id}`),
  create: (contentTypeId, data) => 
    api.post(`/content/${contentTypeId}/entries`, data),
  update: (id, data) => api.put(`/content/entries/${id}`, data),
  delete: (id) => api.delete(`/content/entries/${id}`),
};

// Media
export const media = {
  upload: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/media/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  getAll: (params) => api.get('/media', { params }),
  delete: (id) => api.delete(`/media/${id}`),
};

// Auth
export const auth = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (data) => api.post('/auth/register', data),
  me: () => api.get('/auth/me'),
  logout: () => api.post('/auth/logout'),
};