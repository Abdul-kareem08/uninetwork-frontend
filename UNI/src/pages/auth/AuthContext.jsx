
import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

import api from '../../api/axiosConfig';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // GET CURRENT LOGGED-IN USER
  const checkAuth = async () => {
    try {
      const response = await api.get('/auth/me');

      setUser(response.data);

      return response.data;

    } catch (error) {
      setUser(null);

      return null;

    } finally {
      setLoading(false);
    }
  };

  // CHECK SESSION WHEN APPLICATION STARTS
  useEffect(() => {
    checkAuth();
  }, []);

  // LOGOUT USER
  const logout = async () => {
    try {
      await api.post('/auth/logout');

    } catch (error) {
      console.error('Logout error:', error);

    } finally {
      setUser(null);
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        loading,
        checkAuth,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// CUSTOM AUTH HOOK
export const useAuth = () => {

  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      'useAuth must be used within an AuthProvider'
    );
  }

  return context;
};
