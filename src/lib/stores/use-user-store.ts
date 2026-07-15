'use client';

import { create } from 'zustand';

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  createdAt: string;
}

interface UserStore {
  user: User | null;
  isLoading: boolean;
  error: string | null;

  setUser: (user: User | null) => void;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (updates: Partial<User>) => void;
}

const useUserStore = create<UserStore>((set) => ({
  user: null,
  isLoading: false,
  error: null,

  setUser: (user) => set({ user }),

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      // Placeholder: actual API call
      // const response = await fetch('/api/auth/login', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ email, password }),
      // });
      // if (!response.ok) throw new Error('Login failed');
      // const data = await response.json();
      // set({ user: data.user, isLoading: false });

      // TODO: Replace with actual API call
      console.log(`Login attempt for ${email}`);
      set({ isLoading: false });
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : 'Login failed',
        isLoading: false,
      });
    }
  },

  logout: async () => {
    set({ isLoading: true });
    try {
      // const response = await fetch('/api/auth/logout', { method: 'POST' });
      // if (!response.ok) throw new Error('Logout failed');

      set({ user: null, isLoading: false });
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : 'Logout failed',
        isLoading: false,
      });
    }
  },

  updateProfile: (updates) =>
    set((state) => ({
      user: state.user ? { ...state.user, ...updates } : null,
    })),
}));

export { useUserStore };
