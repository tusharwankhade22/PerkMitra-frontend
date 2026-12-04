import { createContext } from 'react';
import type { User, AppUserRole } from '../types';

export interface AuthContextType {
  user: User | null;
  token: string | null;
  role: AppUserRole | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<User>;
  registerLocalFallback: (fullName: string, email: string) => User;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);
