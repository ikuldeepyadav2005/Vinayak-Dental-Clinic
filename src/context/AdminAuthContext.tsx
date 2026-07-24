"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export type AdminRole = "Admin" | "Staff" | "Receptionist";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  avatar: string;
  twoFactorEnabled: boolean;
}

interface AdminAuthContextType {
  user: AdminUser | null;
  isAuthenticated: boolean;
  token: string | null;
  login: (email: string, pass: string, role?: AdminRole, remember?: boolean) => boolean;
  logout: () => void;
  verify2FA: (code: string) => boolean;
  is2FAVerificationRequired: boolean;
  changePassword: (oldPass: string, newPass: string) => boolean;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

const DEFAULT_USER: AdminUser = {
  id: "usr-1",
  name: "Dr. Ruchi Jain",
  email: "admin@vinayakdental.com",
  role: "Admin",
  avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200",
  twoFactorEnabled: true
};

export const AdminAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [is2FAVerificationRequired, setIs2FAVerificationRequired] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const savedToken = localStorage.getItem("admin_jwt_token");
    const savedUser = localStorage.getItem("admin_user");
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (email: string, pass: string, role: AdminRole = "Admin", remember: boolean = true) => {
    if (email.trim() && pass.trim()) {
      // Simulate 2FA check
      if (email.toLowerCase().includes("admin") && !is2FAVerificationRequired) {
        setIs2FAVerificationRequired(true);
        return false;
      }

      const mockToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkRyLiBSdWNoaSBKYWluIiwicm9sZSI6IkFkbWluIn0";
      const loggedUser: AdminUser = {
        ...DEFAULT_USER,
        email,
        role
      };

      setUser(loggedUser);
      setToken(mockToken);
      setIs2FAVerificationRequired(false);

      if (remember) {
        localStorage.setItem("admin_jwt_token", mockToken);
        localStorage.setItem("admin_user", JSON.stringify(loggedUser));
      }
      return true;
    }
    return false;
  };

  const verify2FA = (code: string) => {
    if (code === "123456" || code.length === 6) {
      const mockToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkRyLiBSdWNoaSBKYWluIiwicm9sZSI6IkFkbWluIn0";
      setUser(DEFAULT_USER);
      setToken(mockToken);
      setIs2FAVerificationRequired(false);
      localStorage.setItem("admin_jwt_token", mockToken);
      localStorage.setItem("admin_user", JSON.stringify(DEFAULT_USER));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setIs2FAVerificationRequired(false);
    localStorage.removeItem("admin_jwt_token");
    localStorage.removeItem("admin_user");
    router.push("/admin/login");
  };

  const changePassword = (oldPass: string, newPass: string) => {
    return newPass.length >= 6;
  };

  return (
    <AdminAuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user && !!token,
        token,
        login,
        logout,
        verify2FA,
        is2FAVerificationRequired,
        changePassword
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error("useAdminAuth must be used within an AdminAuthProvider");
  }
  return context;
};
