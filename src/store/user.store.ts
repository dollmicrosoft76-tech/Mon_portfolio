import { create } from 'zustand';
import { profile } from '../data/portfolio';
import type { UserProfile } from '../types/portfolio';

interface UserState {
  user: UserProfile;
}

export const useUserStore = create<UserState>(() => ({
  user: profile,
}));
