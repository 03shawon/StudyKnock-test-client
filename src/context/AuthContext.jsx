import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { api } from '../api/client.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/auth/me')
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  async function login(credentials) {
    const data = await api.post('/auth/login', credentials);
    setUser(data.user);
    toast.success('Welcome back to StudyNook.');
    return data.user;
  }

  async function register(payload) {
    await api.post('/auth/register', payload);
    toast.success('Registration successful! Please login.');
  }

  async function continueWithGoogle() {
    const data = await api.post('/auth/google', {
      name: 'Google Study Guest',
      email: 'google.guest@studynook.local',
      photoURL: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80'
    });
    setUser(data.user);
    toast.success('Signed in with Google.');
    return data.user;
  }

  async function logout() {
    await api.post('/auth/logout', {});
    setUser(null);
    toast.success('You are logged out.');
  }

  const value = useMemo(
    () => ({ user, loading, login, register, continueWithGoogle, logout, setUser }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}
