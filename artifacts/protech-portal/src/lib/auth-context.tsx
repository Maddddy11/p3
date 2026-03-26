import React, { createContext, useContext, useState, useEffect } from "react";
import { useLocation } from "wouter";
import type { UserInfo } from "@workspace/api-client-react";
import { useGetMe } from "@workspace/api-client-react";

interface AuthContextType {
  token: string | null;
  user: UserInfo | null;
  isLoading: boolean;
  login: (token: string) => void;
  logout: () => void;
  requiresPasswordChange: boolean;
  setRequiresPasswordChange: (val: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(localStorage.getItem("protech_token"));
  const [requiresPasswordChange, setRequiresPasswordChange] = useState<boolean>(false);
  const [, setLocation] = useLocation();

  const { data: user, isLoading, isError } = useGetMe({
    query: {
      enabled: !!token,
      retry: false,
    }
  });

  useEffect(() => {
    if (isError) {
      logout();
    }
  }, [isError]);

  const login = (newToken: string) => {
    localStorage.setItem("protech_token", newToken);
    setToken(newToken);
  };

  const logout = () => {
    localStorage.removeItem("protech_token");
    setToken(null);
    setLocation("/login");
  };

  return (
    <AuthContext.Provider value={{
      token,
      user: user || null,
      isLoading,
      login,
      logout,
      requiresPasswordChange,
      setRequiresPasswordChange
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
