import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { apiFetch, parseApiResponse } from '../utils/api';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  targetGoal: string;
  status?: 'active' | 'suspended';
  solvedIds: string[];
  totalAttempts: number;
  successfulAttempts: number;
  dailyActivity: Record<string, number>;
  createdAt: string;
  lastLoginAt?: string;
}

export type AuthModalMode = 'login' | 'signup';

export interface ProgressSyncPayload {
  solvedIds: string[];
  totalAttempts: number;
  successfulAttempts: number;
  dailyActivity: Record<string, number>;
}

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  isAuthLoading: boolean;
  adminToken: string | null;
  ownerEmail: string | null;
  setOwnerSession: (token: string, email: string) => void;
  clearOwnerSession: () => void;
  login: (email: string, password: string) => Promise<AuthUser>;
  signup: (params: {
    name: string;
    email: string;
    password: string;
    targetGoal: string;
  }) => Promise<AuthUser>;
  logout: () => Promise<void>;
  syncProgress: (payload: ProgressSyncPayload) => Promise<void>;
  updateProfile: (data: { name?: string; targetGoal?: string }) => Promise<AuthUser | null>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Store auth & owner bearer tokens strictly in React memory (never in localStorage/sessionStorage)
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [ownerEmail, setOwnerEmail] = useState<string | null>(null);
  const [isAuthLoading] = useState<boolean>(false);

  // Clean up any legacy token key if present
  useEffect(() => {
    try {
      localStorage.removeItem('algox_auth_token');
    } catch {
      // ignore
    }
  }, []);

  const persistSession = (newToken: string, newUser: AuthUser) => {
    setToken(newToken);
    setUser(newUser);
  };

  const setOwnerSession = useCallback((newAdminToken: string, email: string) => {
    setAdminToken(newAdminToken);
    setOwnerEmail(email);
  }, []);

  const clearOwnerSession = useCallback(() => {
    setAdminToken(null);
    setOwnerEmail(null);
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<AuthUser> => {
    const res = await apiFetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await parseApiResponse(res);
    if (!res.ok) {
      throw new Error(data?.error || 'Login failed. Please check your credentials.');
    }
    persistSession(data.token, data.user);
    return data.user;
  }, []);

  const signup = useCallback(
    async ({
      name,
      email,
      password,
      targetGoal,
    }: {
      name: string;
      email: string;
      password: string;
      targetGoal: string;
    }): Promise<AuthUser> => {
      const res = await apiFetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, targetGoal }),
      });
      const data = await parseApiResponse(res);
      if (!res.ok) {
        throw new Error(data?.error || 'Sign up failed. Please try again.');
      }
      persistSession(data.token, data.user);
      return data.user;
    },
    []
  );

  const logout = useCallback(async () => {
    try {
      const headers: Record<string, string> = {};
      if (token) headers.Authorization = `Bearer ${token}`;
      await apiFetch('/api/auth/logout', { method: 'POST', headers });
    } catch {
      // ignore
    }
    setToken(null);
    setUser(null);
  }, [token]);

  const syncProgress = useCallback(
    async (payload: ProgressSyncPayload) => {
      if (!token) return;
      try {
        const res = await apiFetch('/api/auth/profile', {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          const data = await parseApiResponse(res);
          if (data?.user) setUser(data.user);
        }
      } catch {
        // silent fallback
      }
    },
    [token]
  );

  const updateProfile = useCallback(
    async (payload: { name?: string; targetGoal?: string }): Promise<AuthUser | null> => {
      if (!token) return null;
      const res = await apiFetch('/api/auth/profile', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const data = await parseApiResponse(res);
      if (!res.ok) {
        throw new Error(data?.error || 'Failed to update profile.');
      }
      if (data?.user) {
        setUser(data.user);
        return data.user;
      }
      return null;
    },
    [token]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthLoading,
        adminToken,
        ownerEmail,
        setOwnerSession,
        clearOwnerSession,
        login,
        signup,
        logout,
        syncProgress,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
