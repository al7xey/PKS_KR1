import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, MOCK_USERS } from '../data';

interface AuthContextType {
  user: User | null;
  login: (id: string) => void;
  logout: () => void;
  setUser: (u: User | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<User | null>(() => {
    try {
      const stored = localStorage.getItem('priuti_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const login = (id: string) => {
    const foundUser = MOCK_USERS.find(u => u.id === id);
    if (foundUser) {
      setUserState(foundUser);
      localStorage.setItem('priuti_user', JSON.stringify(foundUser));
    }
  };

  const setUser = (u: User | null) => {
    setUserState(u);
    if (u) localStorage.setItem('priuti_user', JSON.stringify(u));
    else localStorage.removeItem('priuti_user');
  };

  const logout = () => {
    setUserState(null);
    localStorage.removeItem('priuti_user');
    localStorage.removeItem('priuti_token');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}