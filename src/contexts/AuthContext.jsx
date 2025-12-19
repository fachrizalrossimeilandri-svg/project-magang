// src/contexts/AuthContext.jsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import { apiGet } from '../api/apiClient';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // cek user dari localStorage saat pertama kali load
  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) {
      setUser(JSON.parse(stored));
    }
    setLoading(false);
  }, []);

  // fungsi login
  const login = async (email, password) => {
    const data = await apiGet(`/users?email=${email}&password=${password}`);
    if (!data || data.length === 0) {
      throw new Error('Email atau password salah');
    }
    const loggedInUser = data[0];
    setUser(loggedInUser);
    localStorage.setItem('user', JSON.stringify(loggedInUser));
    return loggedInUser;
  };

  // fungsi logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const value = { user, loading, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// hook supaya gampang dipakai di komponen lain
export function useAuth() {
  return useContext(AuthContext);
}
