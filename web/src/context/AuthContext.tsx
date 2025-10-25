"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { AuthUser, UserProfile } from "@/types";
import { createApiClient } from "@/lib/api";
import axios from "axios";

interface AuthContextValue {
  user: AuthUser | null;
  profile: UserProfile | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
  }) => Promise<void>;
  logout: () => void;
  refreshProfile: () => Promise<void>;
  updateProfile: (data: Partial<UserProfile>) => Promise<void>;
  requestPasswordReset: (email: string) => Promise<void>;
  resetPassword: (token: string, newPassword: string) => Promise<void>;
  hasRole: (role: string) => boolean;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STORAGE_KEY = "cake-shop-auth";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed: AuthUser = JSON.parse(stored);
        setUser(parsed);
      } catch (error) {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const client = createApiClient();
    const response = await client.post<AuthUser>("/api/auth/login", {
      email,
      password,
    });
    setUser(response.data);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(response.data));
    setProfile(null);
  }, []);

  const register = useCallback(
    async (data: { firstName: string; lastName: string; email: string; password: string }) => {
      const client = createApiClient();
      const response = await client.post<AuthUser>("/api/auth/register", data);
      setUser(response.data);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(response.data));
      setProfile(null);
    },
    []
  );

  const logout = useCallback(() => {
    setUser(null);
    setProfile(null);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const refreshProfile = useCallback(async () => {
    if (!user) {
      setProfile(null);
      return;
    }
    try {
      const client = createApiClient(user.token);
      const response = await client.get<UserProfile>("/api/users/me");
      setProfile(response.data);
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        logout();
      } else {
        throw error;
      }
    }
  }, [logout, user]);

  useEffect(() => {
    if (user) {
      refreshProfile().catch(() => {
        /* handled */
      });
    }
  }, [user, refreshProfile]);

  const updateProfile = useCallback(
    async (data: Partial<UserProfile>) => {
      if (!user) {
        throw new Error("Not authenticated");
      }
      const client = createApiClient(user.token);
      const response = await client.put<UserProfile>("/api/users/me", data);
      setProfile(response.data);
    },
    [user]
  );

  const requestPasswordReset = useCallback(async (email: string) => {
    const client = createApiClient();
    await client.post("/api/auth/password-reset/request", { email });
  }, []);

  const resetPassword = useCallback(async (token: string, newPassword: string) => {
    const client = createApiClient();
    await client.post("/api/auth/password-reset/confirm", {
      token,
      newPassword,
    });
  }, []);

  const hasRole = useCallback(
    (role: string) => {
      if (!user) return false;
      return user.roles.includes(role);
    },
    [user]
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      profile,
      loading,
      login,
      register,
      logout,
      refreshProfile,
      updateProfile,
      requestPasswordReset,
      resetPassword,
      hasRole,
    }),
    [
      user,
      profile,
      loading,
      login,
      register,
      logout,
      refreshProfile,
      updateProfile,
      requestPasswordReset,
      resetPassword,
      hasRole,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
};
