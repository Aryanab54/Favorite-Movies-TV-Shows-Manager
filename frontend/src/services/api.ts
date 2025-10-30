import axios from 'axios';
import { MediaEntry, CreateMediaEntry, UpdateMediaEntry } from '../types';

const API_BASE_URL = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests if available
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
      // Don't reload, let the app handle auth state
    }
    return Promise.reject(error);
  }
);

export const mediaService = {
  getAll: (page = 1, limit = 20, search?: string, type?: string) => {
    const params = new URLSearchParams({ page: page.toString(), limit: limit.toString() });
    if (search) params.append('search', search);
    if (type) params.append('type', type);
    return api.get<{ entries: MediaEntry[]; pagination: { hasNext: boolean; total: number } }>(`/entries?${params}`);
  },
  
  create: (data: CreateMediaEntry | FormData) => 
    api.post<MediaEntry>('/entries', data, {
      headers: data instanceof FormData ? { 'Content-Type': 'multipart/form-data' } : {}
    }),
  
  update: (id: number, data: Partial<CreateMediaEntry>) => 
    api.put<MediaEntry>(`/entries/${id}`, data),
  
  delete: (id: number) => 
    api.delete(`/entries/${id}`),
};

export const authService = {
  login: (email: string, password: string) => 
    api.post<{ token: string; user: any }>('/auth/login', { email, password }),
  
  register: (email: string, password: string, name: string) => 
    api.post<{ token: string; user: any }>('/auth/register', { email, password, name }),
};