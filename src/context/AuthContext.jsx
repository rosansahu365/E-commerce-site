import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const VALID_USERNAME = 'abcd';
const VALID_PASSWORD = '1234';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = sessionStorage.getItem('threadline_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      sessionStorage.setItem('threadline_user', JSON.stringify(user));
    } else {
      sessionStorage.removeItem('threadline_user');
    }
  }, [user]);

  const login = (username, password) => {
    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
      setUser({ username, name: 'Guest Shopper' });
      setError('');
      return true;
    }
    setError('Invalid username or password. Try again.');
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, error, setError }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
