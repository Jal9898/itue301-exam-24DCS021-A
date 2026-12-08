import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('sp_token') || null);
  const [customer, setCustomer] = useState(() => {
    const saved = localStorage.getItem('sp_customer');
    return saved ? JSON.parse(saved) : null;
  });

  const role = customer?.role || null;

  const login = (customerData, jwtToken) => {
    setCustomer(customerData);
    setToken(jwtToken);
    localStorage.setItem('sp_customer', JSON.stringify(customerData));
    localStorage.setItem('sp_token', jwtToken);
  };

  const logout = () => {
    setCustomer(null);
    setToken(null);
    localStorage.removeItem('sp_customer');
    localStorage.removeItem('sp_token');
  };

  return (
    <AuthContext.Provider
      value={{
        customer,
        token,
        role,
        isAuthenticated: Boolean(token && customer),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return context;
};
