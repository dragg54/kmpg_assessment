import axios from 'axios';
import { toast } from 'sonner';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'aplication/json',
  },
  timeout: 30000,
  withCredentials: true
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => {
    toast.dismiss(); 
    toast.success(response.data?.message || 'Request successful');
    return response},
  (error) => {
    if (error.response?.status == 401) {
      window.location.href = "/login"
    }
    toast.error(error.response?.data?.message || error.message || 'Request failed')
    return Promise.reject(error);
  }
);

export default api;
