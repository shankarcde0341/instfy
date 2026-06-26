import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import "./App.css";
import "./assets/css/style.css";

import Navbar from "./components/Navbar";
import Mainsection from "./components/Mainsection";
import Footer from "./components/Footer";
import Register from "./components/Register";
import Userlogin from "./components/Userlogin";
import Dashboard from "./components/Dashboard";

function App() {
  const [count, setCount] = useState(0);

  return (
    <BrowserRouter>

      <Routes>

        {/* HOME PAGE (Navbar + content + footer) */}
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

        {/* LOGIN PAGE */}
        <Route path="/Userlogin" element={<Userlogin/>}/>
        {/* REGISTER PAGE */}
        <Route path="/signup" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;