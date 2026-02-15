/* eslint-disable @typescript-eslint/no-explicit-any */
import axios, { InternalAxiosRequestConfig } from 'axios';
import { getToken } from './auth';

// We use an environment variable for the URL so it's easy to change for production
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to attach the JWT token to every request automatically
api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getToken();
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error: any) => {
  return Promise.reject(error);
});

// Response Interceptor: This is crucial for "Syncing"
// If the backend returns a 401 (Unauthorized), we can clear the token or redirect to login
api.interceptors.response.use(
  (response: any) => response,
  (error: { response: { status: number; }; }) => {
    if (error.response?.status === 401) {
      // Optional: Logic to logout user if token expires
      console.warn('Unauthorized! Redirecting or clearing session...');
    }
    return Promise.reject(error);
  }
);

export default api;