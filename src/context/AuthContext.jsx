import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { mockAuth } from "@/data/mockData";

const AUTH_STORAGE_KEY = "healthapp_auth";

const AuthContext = createContext(undefined);

function readStoredAuth() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw);
    if (!parsed?.token || !parsed?.user) {
      return null;
    }
    return parsed;
  } catch (error) {
    console.warn("Failed to parse auth storage", error);
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  useEffect(() => {
    const stored = readStoredAuth();
    if (stored) {
      setUser(stored.user);
      setToken(stored.token);
      setStatus("authenticated");
    }
  }, []);

  const persistAuth = useCallback((next) => {
    if (next) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(next));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  }, []);

  const login = useCallback(
    async ({ email, password }) => {
      setStatus("loading");
      setError(null);
      try {
        const response = await fetch("/api/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        });

        const raw = await response.text();
        const data = raw ? JSON.parse(raw) : {};

        if (!response.ok) {
          throw new Error(data?.message || "ログインに失敗しました。");
        }

        setUser(data.user);
        setToken(data.token);
        setStatus("authenticated");
        persistAuth(data);

        return data;
      } catch (loginError) {
        const fallbackEmail = mockAuth.credentials.email;
        const fallbackPassword = mockAuth.credentials.password;
        if (email === fallbackEmail && password === fallbackPassword) {
          const fallbackData = { token: mockAuth.token, user: mockAuth.user };
          setUser(fallbackData.user);
          setToken(fallbackData.token);
          setStatus("authenticated");
          persistAuth(fallbackData);
          return fallbackData;
        }

        setStatus("error");
        setError(loginError);
        throw loginError;
      }
    },
    [persistAuth]
  );

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    setStatus("idle");
    setError(null);
    persistAuth(null);
  }, [persistAuth]);

  const value = useMemo(
    () => ({
      user,
      token,
      status,
      error,
      isAuthenticated: Boolean(token),
      login,
      logout,
    }),
    [error, login, logout, status, token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
