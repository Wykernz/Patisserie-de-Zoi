import axios from 'axios';

export const TOKEN_STORAGE_KEY = 'pdz_auth_token';

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach JWT token to every outgoing request
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Normalize API errors into clean Error objects
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status = error.response?.status;
    const serverMessage = error.response?.data?.error?.message;

    if (status === 401 && window.location.pathname !== '/login') {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      window.location.href = '/login';
    }

    const friendlyMessage = serverMessage || error.message || 'Network request failed.';
    return Promise.reject(new Error(friendlyMessage));
  },
);