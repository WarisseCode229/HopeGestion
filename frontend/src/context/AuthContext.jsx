import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check for stored auth token on mount
    const storedUser = localStorage.getItem('hope_user');
    const storedToken = localStorage.getItem('hope_token');
    
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Simulate API call - replace with actual API
      // const response = await api.post('/auth/login', { email, password });
      
      // Demo user for testing
      const demoUser = {
        id: 1,
        name: 'Jean Koffi',
        email: email,
        role: 'gestionnaire',
        agency: 'Hope Immobilier Cotonou',
        avatar: null,
      };
      
      const token = 'demo_token_' + Date.now();
      
      localStorage.setItem('hope_user', JSON.stringify(demoUser));
      localStorage.setItem('hope_token', token);
      
      setUser(demoUser);
      setIsAuthenticated(true);
      
      return { success: true, user: demoUser };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const register = async (userData) => {
    try {
      // Simulate API call - replace with actual API
      const newUser = {
        id: Date.now(),
        name: userData.name,
        email: userData.email,
        role: userData.role || 'gestionnaire',
        agency: userData.agency || 'Nouvelle Agence',
        avatar: null,
      };
      
      const token = 'demo_token_' + Date.now();
      
      localStorage.setItem('hope_user', JSON.stringify(newUser));
      localStorage.setItem('hope_token', token);
      
      setUser(newUser);
      setIsAuthenticated(true);
      
      return { success: true, user: newUser };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('hope_user');
    localStorage.removeItem('hope_token');
    setUser(null);
    setIsAuthenticated(false);
  };

  const updateProfile = (updates) => {
    const updatedUser = { ...user, ...updates };
    localStorage.setItem('hope_user', JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    register,
    logout,
    updateProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
