"use client";
import { createContext, useState, useContext, useEffect } from "react";

// 1. Criamos o contexto como uma constante interna (sem export)
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [userName, setUserName] = useState(() => {
    if (typeof window !== "undefined") {
      const storedName = localStorage.getItem("userName");
      return storedName || "";
    }
    return "";
  });

  useEffect(() => {
    if (userName) {
      localStorage.setItem("userName", userName);
    } else {
      localStorage.removeItem("userName");
    }
  }, [userName]);

  // Passamos o valor para o Provider
  return (
    <AuthContext.Provider value={{ userName, setUserName }}>
      {children}
    </AuthContext.Provider>
  );
}

// 2. O Hook para usar o contexto em outros componentes
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
