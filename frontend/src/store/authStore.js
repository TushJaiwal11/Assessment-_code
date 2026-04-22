import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '../api/client';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      accessToken: null,
      refreshToken: null,
      username: null,
      isAuthenticated: false,

      setTokens: (accessToken, refreshToken, username) => {
        set((state) => ({
          accessToken,
          refreshToken,
          username: username || state.username,
          isAuthenticated: true,
        }));
      },

      clearAuth: () => {
        set({ accessToken: null, refreshToken: null, username: null, isAuthenticated: false });
      },

      login: async (username, password) => {
        const { data } = await api.post('/auth/login', { username, password });
        const { accessToken, refreshToken, username: user } = data.data;
        set({ accessToken, refreshToken, username: user, isAuthenticated: true });
        return data;
      },

      register: async (username, email, password) => {
        const { data } = await api.post('/auth/register', { username, email, password });
        const { accessToken, refreshToken, username: user } = data.data;
        set({ accessToken, refreshToken, username: user, isAuthenticated: true });
        return data;
      },

      logout: async () => {
        try {
          await api.post('/auth/logout');
        } catch (_) {}
        get().clearAuth();
      },
    }),
    {
      name: 'cx-auth',
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        username: state.username,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
