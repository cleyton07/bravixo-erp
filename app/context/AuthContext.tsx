"use client";

import { createContext, useContext } from "react";

type UserRole = "admin" | "user";

type AuthContextType = {
  role: UserRole;
};

const AuthContext = createContext<AuthContextType>({
  role: "admin", // muda depois via login
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  return (
    <AuthContext.Provider value={{ role: "admin" }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

