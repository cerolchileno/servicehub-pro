import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import React from 'react';

const AuthContext = createContext(null);

function getSavedUser() {
  try {
    const saved = localStorage.getItem('servicehub_user');
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    console.error('Erro ao carregar usuário salvo:', error);
    localStorage.removeItem('servicehub_user');
    localStorage.removeItem('servicehub_token');
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getSavedUser);
  const [loading, setLoading] = useState(false);

  async function login(email, password) {
    const { data } = await api.post('/auth/login', {
      email,
      password,
    });

    localStorage.setItem('servicehub_token', data.token);
    localStorage.setItem('servicehub_user', JSON.stringify(data.user));

    setUser(data.user);

    return data.user;
  }

  function logout() {
    localStorage.removeItem('servicehub_token');
    localStorage.removeItem('servicehub_user');
    setUser(null);
  }

  useEffect(() => {
    const token = localStorage.getItem('servicehub_token');

    if (!token) {
      return;
    }

    setLoading(true);

    api
      .get('/auth/me')
      .then(({ data }) => {
        localStorage.setItem(
          'servicehub_user',
          JSON.stringify(data.user)
        );

        setUser(data.user);
      })
      .catch(() => {
        logout();
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const value = useMemo(
    () => ({
      user,
      login,
      logout,
      loading,
      isAuthenticated: Boolean(user),
    }),
    [user, loading]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      'useAuth deve ser usado dentro de AuthProvider'
    );
  }

  return context;
}