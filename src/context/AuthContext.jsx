import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });

  function login(email, perfil) {
    const loggedUser = {
      nome: perfil === 'empresa' ? 'Empresa Demo' : 'Aluno Demo',
      email,
      perfil
    };

    localStorage.setItem('user', JSON.stringify(loggedUser));
    localStorage.setItem('token', 'token-demo-frontend');
    setUser(loggedUser);
  }

  function logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
  }

  const value = useMemo(() => ({ user, login, logout }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider');
  }

  return context;
}
