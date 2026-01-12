import React, { createContext, useEffect, useState } from "react";
import { storage } from "../services/storage";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const t = await storage.getToken();
        setToken(t);
      } finally {
        setIsReady(true);
      }
    })();
  }, []);

  const login = async (newToken) => {
    await storage.setToken(newToken);
    setToken(newToken);
  };

  const logout = async () => {
    await storage.removeToken();
    setToken(null);
  };

  const reset = async () => {
    await storage.clearAll();
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, isReady, login, logout, reset }}>
      {children}
    </AuthContext.Provider>
  );
};
