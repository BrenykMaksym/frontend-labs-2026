import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);
const demoUser = { id: 'student', username: 'student', password: 'traffic', name: 'Студент' };

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  function login({ username, password }) {
    if (username !== demoUser.username || password !== demoUser.password) return false;
    setUser({ id: demoUser.id, name: demoUser.name });
    return true;
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: user !== null, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error('AuthProvider is required');
  return auth;
}
