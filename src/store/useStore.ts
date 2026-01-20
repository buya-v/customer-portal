import { create } from 'zustand';
import { User } from '../types';

interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  activeTab: 'dashboard' | 'orders' | 'tracking';
  login: (user: User) => void;
  logout: () => void;
  setTab: (tab: 'dashboard' | 'orders' | 'tracking') => void;
}

// Mock initial user for David Thompson scenario
const MOCK_USER: User = {
  id: 'u_123',
  name: 'David Thompson',
  email: 'david@example.com',
  role: 'customer',
};

export const useStore = create<AppState>((set) => ({
  user: MOCK_USER,
  isAuthenticated: true,
  activeTab: 'dashboard',
  login: (user) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
  setTab: (tab) => set({ activeTab: tab }),
}));