import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

// CSS files ko import kiya style apply karne ke liye
import "./App.css";
import "./assets/css/style.css";

import { AuthProvider } from "./context/AuthContext"; 

// Saare Pages aur Components ko import kiya
import Navbar from "./components/Navbar";
import Mainsection from "./components/Mainsection";
import Footer from "./components/Footer";
import Userlogin from "./components/Userlogin";
<<<<<<< HEAD
import Forgotpassword from "./components/Forgotpassword";
=======
>>>>>>> bd2c4970ea40a370b1ad4704a60486d67a9cedc7
import Dashboard from "./components/Dashboard";

// ProtectedRoute import kiya jo Dashboard ko block karega bina login ke
import ProtectedRoute from "./components/ProtectedRoute"; 

function App() {
  // 'count' state abhi use nahi ho rahi hai, ise aap hata bhi sakte hain
  const [count, setCount] = useState(0);

  return (
    // 1. [AUTH PROVIDER]: Sabse upar hai taaki baaki saare components (Navbar, Login, Dashboard) 
    // ko login data (user, login, logout) ka access mil sake.
    <AuthProvider>
      
      {/* 2. [BROWSER ROUTER]: Yeh poori app me URL routing (pages badalna) ko enable karta hai */}
      <BrowserRouter>

        <Routes>

          {/* HOME PAGE ROUTE (Path: "/") */}
          {/* Jab koi normal website kholega, toh use Navbar, Main content, aur Footer dikhega */}
          <Route
            path="/"
            element={
              <>
                <Navbar />
                <Mainsection />
                <Footer />
              </>
            }
          />

          {/* LOGIN & REGISTER PAGE ROUTE (Path: "/Userlogin") */}
          {/* Jab user 'Log in' ya 'Get Started' par click karega, toh ye form dikhega */}
          <Route path="/Userlogin" element={<Userlogin />} />

<<<<<<< HEAD
          <Route
                path="/forgot-password"
                element={<Forgotpassword />}
          />

=======
>>>>>>> bd2c4970ea40a370b1ad4704a60486d67a9cedc7
          {/* SECURE DASHBOARD ROUTE (Path: "/Dashboard") */}
          {/* Humne <Dashboard /> ko <ProtectedRoute> ke andar band (wrap) kar diya hai. */}
          {/* Iska matlab agar user logged in nahi hoga, toh ye use automatic "/Userlogin" par bhej dega */}
          <Route 
            path="/Dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />

          {/* CATCH-ALL ROUTE: Agar koi galat URL dale, toh use automatic home page "/" par bhej do */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>

      </BrowserRouter>

    </AuthProvider>
  );
}

export default App;