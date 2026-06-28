import { createContext, useContext, useState } from "react";

// 1. Context banaya (Capital C ke sath)
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user_info");
    try {
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      localStorage.removeItem("user_info");
      return null;
    }
  });

  const login = (userData) => {
    setUser(userData); 
    localStorage.setItem("user_info", JSON.stringify(userData)); 
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user_info");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// 2. Custom hook (Yahan dhyan dein, yeh sahi AuthContext return kar raha hai)
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    console.error("useAuth is returning undefined because it is used outside AuthProvider!");
  }
  return context; 
};
