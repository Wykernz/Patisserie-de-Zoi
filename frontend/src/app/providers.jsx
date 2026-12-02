import { QueryClientProvider, useQuery, useQueryClient } from '@tanstack/react-query';
import { createContext, useContext, useState } from 'react';
import { ToastProvider } from '../components/ui/Toast.jsx';
import { apiClient, TOKEN_STORAGE_KEY } from '../lib/axios.js';
import { queryClient } from '../lib/queryClient.js';
import { queryKeys } from '../lib/queryKeys.js';

const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const qc = useQueryClient();
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_STORAGE_KEY));

  const meQuery = useQuery({
    queryKey: queryKeys.me,
    queryFn: async () => {
      const res = await apiClient.get('/auth/me');
      return res.data.user;
    },
    enabled: Boolean(token),
    retry: false,
  });

  function saveSession(newToken, userObj) {
    localStorage.setItem(TOKEN_STORAGE_KEY, newToken);
    setToken(newToken);
    qc.setQueryData(queryKeys.me, userObj);
  }

  function logout() {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken(null);
    qc.clear();
  }

  const value = {
    token,
    user: meQuery.data || null,
    isAuthenticated: Boolean(token),
    isLoading: Boolean(token) && meQuery.isLoading,
    saveSession,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}

export function AppProviders({ children }) {
  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <AuthProvider>{children}</AuthProvider>
      </ToastProvider>
    </QueryClientProvider>
  );
}