import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  signup: (data: any) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user is stored in localStorage
    const storedUser = localStorage.getItem('foodapp_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    // Demo login
    if (username === 'demo' && password === 'demo') {
      const demoUser: User = {
        id: '1',
        name: 'Demo User',
        email: 'demo@foodapp.com',
        phone: '+1 234 567 8900',
      };
      setUser(demoUser);
      setIsAuthenticated(true);
      localStorage.setItem('foodapp_user', JSON.stringify(demoUser));
      return true;
    }
    return false;
  };

  const signup = async (data: any): Promise<boolean> => {
    // Demo signup
    const newUser: User = {
      id: '1',
      name: data.name,
      email: data.email,
      phone: data.phone,
    };
    setUser(newUser);
    setIsAuthenticated(true);
    localStorage.setItem('foodapp_user', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('foodapp_user');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout, signup }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
