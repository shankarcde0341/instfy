import { Navigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext"; 

// 'ProtectedRoute' ek security guard ki tarah kaam karta hai
// Iske andar jo bhi component wrap hoga (jaise Dashboard), yeh uski hifazat karega
const ProtectedRoute = ({ children }) => {
  
  // AuthContext se 'user' ki state mangwa rahe hain check karne ke liye
  const { user } = useAuth();

  // CONDITION: Agar 'user' null hai (yani user logged in nahi hai)
  if (!user) {
    // Toh user ko automatic redirect (bhej) do "/Userlogin" page par
    // 'replace' lagane se user browser ke back button se wapas nahi aa payega
    return <Navigate to="/Userlogin" replace />;
  }

  // CONDITION PASSED: Agar user logged in hai, toh use Dashboard dekhne do (children render hoga)
  return children;
};

export default ProtectedRoute;