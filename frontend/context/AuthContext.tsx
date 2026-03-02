'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import { useRouter } from 'next/navigation';

interface AuthUser {
  id: number;
  name: string;
  email: string;
  [key: string]: unknown;
}

interface AuthContextType {
  token: string | null;
  user: AuthUser | null;
  login: (token: string, user: AuthUser) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const router = useRouter();

  // Au chargement du site, on regarde si on a déjà un token en mémoire
  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem('domus_token');
      const storedUser = localStorage.getItem('domus_user');
      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      }
    };
    initAuth();
  }, []);

  const login = (newToken: string, userData: AuthUser) => {
    setToken(newToken);
    setUser(userData);
    localStorage.setItem('domus_token', newToken);
    localStorage.setItem('domus_user', JSON.stringify(userData));
    router.push('/'); // Redirige vers l'accueil après connexion
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('domus_token');
    localStorage.removeItem('domus_user');
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined)
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  return context;
};
