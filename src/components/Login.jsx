import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  // 1. State banayi jo track karegi ki 'login' active hai ya 'signup'
  const [activeTab, setActiveTab] = useState("login");

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background: "linear-gradient(135deg, #ba6ef0, #8b8b8b)"
      }}
    >
      {/* GLASS CARD */}
      <div
        style={{
          position: "relative",
          background: "rgba(255, 255, 255, 0.1)", // transparent glass
          borderRadius: "16px",
          padding: "40px 30px 30px 30px",
          width: "100%",
          maxWidth: "440px",
          backdropFilter: "blur(15px)", // main glass effect
          WebkitBackdropFilter: "blur(15px)", 
          border: "1px solid rgba(131, 225, 247, 0.2)",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
          color: "#fff" // text white for inputs
        }}>
        <Link to="/dashboard" 
        style={{
            position: "absolute",
            top: "1px",
            right: "8px",
            fontSize: "18px",
            color: "#fff",
            textDecoration: "none",
            background: "rgba(255,255,255,0.15)",
            padding: "6px 8px",
            borderRadius: "8px",
            zIndex: "9"
          }}>
            
          <i className="fa-solid fa-house"></i>
        </Link>

        {/* Tab Switch Buttons */}
        <div className="tab-switch mb-3">
          {/* Agar activeTab 'login' hai toh 'on' class automatic add hogi */}
          <button
            className={`tab-sw-btn ${activeTab === "login" ? "on" : ""}`}
            onClick={() => setActiveTab("login")}>
            Log In
          </button>

          {/* Agar activeTab 'signup' hai toh 'on' class automatic add hogi */}
          <button
            className={`tab-sw-btn ${activeTab === "signup" ? "on" : ""}`}
            onClick={() => setActiveTab("signup")}
          >
            Sign Up
          </button>
        </div>

        {/* 2. Conditional Rendering: Agar activeTab 'login' hai tabhi yeh div dikhega */}
        {activeTab === "login" && (
          <div id="fLogin">
            <label className="olbl" style={{ textAlign: "left", color: "white" }}>
              Email address
            </label>
            <input className="oinp" type="email" />

            <label className="olbl" style={{ textAlign: "left", color: "white" }}>
              Password
            </label>
            <input className="oinp" type="password" />

            <button className="bgrd btn w-100 py-3 mt-3">Log In</button>
          </div>
        )}

        {/* 3. Conditional Rendering: Agar activeTab 'signup' hai tabhi yeh div dikhega */}
        {activeTab === "signup" && (
          <div id="fSignup">
            <label className="olbl" style={{ textAlign: "left", color: "white" }}>
              Full name
            </label>
            <input className="oinp" type="text" />

            <label className="olbl" style={{ textAlign: "left", color: "white" }}>
              Email
            </label>
            <input className="oinp" type="email" />

            <label className="olbl" style={{ textAlign: "left", color: "white" }}>
              Password
            </label>
            <input className="oinp" type="password" />

            <button className="bgrd btn w-100 py-3 mt-3">Create Account</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Login;