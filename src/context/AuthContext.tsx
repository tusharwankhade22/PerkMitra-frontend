import React, { useState, useEffect } from 'react';
import type { User, AppUserRole } from '../types';
import { api } from '../api/client';
import { AuthContext } from './authContextDef';
import { TEST_ACCOUNTS } from './testAccounts';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('perkmitra_token'));
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('perkmitra_active_user');
    return saved ? JSON.parse(saved) : null;
  });

  const role: AppUserRole | null = user?.role ?? null;
  const isAuthenticated = Boolean(user && token);

  useEffect(() => {
    if (user) {
      localStorage.setItem('perkmitra_active_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('perkmitra_active_user');
    }
  }, [user]);

  const login = async (email: string, password: string): Promise<User> => {
    const cleanEmail = email.trim().toLowerCase();

    // First check local test accounts cleanly if backend is offline or for instant demo testing
    const matchedTest = TEST_ACCOUNTS.find((acc) => acc.email.toLowerCase() === cleanEmail);

    try {
      const res = await api.auth.login({ email: cleanEmail, password });
      setToken(res.accessToken);
      localStorage.setItem('perkmitra_token', res.accessToken);
      setUser(res.user);
      return res.user;
    } catch {
      if (matchedTest && matchedTest.password === password) {
        const u = { ...matchedTest.user };
        setUser(u);
        setToken('demo-jwt-token');
        localStorage.setItem('perkmitra_token', 'demo-jwt-token');
        return u;
      }
      throw new Error('Invalid email or password.');
    }
  };

  const registerLocalFallback = (fullName: string, email: string): User => {
    const newOwner: User = {
      id: 'u-' + Date.now(),
      fullName: fullName || 'Cafe Owner',
      email: email.trim().toLowerCase(),
      platformRole: 'USER',
      businessId: 'b-001',
      role: 'BUSINESS_OWNER',
    };
    setUser(newOwner);
    setToken('demo-jwt-token');
    localStorage.setItem('perkmitra_token', 'demo-jwt-token');
    return newOwner;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('perkmitra_token');
    localStorage.removeItem('perkmitra_active_user');
  };

  return (
    <AuthContext.Provider value={{ user, token, role, isAuthenticated, login, registerLocalFallback, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
