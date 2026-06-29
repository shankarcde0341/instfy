<<<<<<< HEAD
import React from "react";
import { Link } from "react-router-dom";
=======
>>>>>>> bd2c4970ea40a370b1ad4704a60486d67a9cedc7
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Userlogin() {

    // Ye state decide karti hai ki Login form dikhega ya Signup form
    // Default me Login form open hoga
    const [activeTab, setActiveTab] = useState("login");


    // ================= LOGIN STATES =================
    const { login } = useAuth(); // Context se login le aaye
    const navigate = useNavigate();

    // Login form ke input values ko store karta hai
    const [loginData, setLoginData] = useState({
        email: "",
        password: "",
    });

    // Agar login me koi error aaye to uska message yaha store hoga
    const [loginError, setLoginError] = useState("");


    // ================= SIGNUP STATES =================

    // Signup form ke saare input values yaha store honge
    const [signupData, setSignupData] = useState({
        name: "",
        email: "",
        password: "",
    });

    // Signup ke time agar error aaye to uska message yaha store hoga
    const [signupError, setSignupError] = useState("");


    // ================= INPUT HANDLERS =================

    const readApiResponse = async (response) => {
        const text = await response.text();

        if (!text) {
            throw new Error(
                "Backend se empty response aaya. Please check backend server port 5000 par running hai."
            );
        }

        try {
            return JSON.parse(text);
        } catch {
            throw new Error("Backend ne JSON response nahi bheja. API route/proxy check karein.");
        }
    };

    // Login form ke input change hone par state update karta hai
    const handleLoginChange = (e) => {
        setLoginData({
            ...loginData,              // Purana data copy karo
            [e.target.name]: e.target.value, // Sirf jis input me typing hui usko update karo
        });
    };

    // Signup form ke input change hone par state update karta hai
    const handleSignupChange = (e) => {
        setSignupData({
            ...signupData,
            [e.target.name]: e.target.value,
        });
    };


    // ================= LOGIN SUBMIT =================

    // Login button click hone par ye function chalega
    const handleLoginSubmit = async (e) => {

        // Form reload hone se rokta hai
        e.preventDefault();

        // Purana error remove kar deta hai
        setLoginError("");

        try {

            // Backend API ko login request bhej raha hai
            const response = await fetch("/api/auth/login", {
                method: "POST",

                // Hum JSON data bhej rahe hain
                headers: {
                    "Content-Type": "application/json",
                },

                // Login data ko JSON me convert karke bhejna
                body: JSON.stringify(loginData),
            });

            // Response ko JSON me convert karna
            const data = await readApiResponse(response);

            // Agar response success nahi hai to error throw karo
            if (!response.ok)
                throw new Error(data.message || "Invalid credentials");

            // Login success hone par token browser me save karna
            localStorage.setItem("token", data.token);

            // Success message
            login(data.user);
            alert(`Welcome, ${data.user.name}!`);
            navigate("/Dashboard");

        } catch (err) {

            // Agar error aaye to usko screen par dikhao
            setLoginError(err.message);
        }
    };

    // Default mein password hide rahega (false)
        const [showPassword, setShowPassword] = useState(false);


    // ================= SIGNUP SUBMIT =================

    // Signup button click hone par ye function chalega
    const handleSignupSubmit = async (e) => {

        // Form refresh hone se rokta hai
        e.preventDefault();

        // Purana error clear kar deta hai
        setSignupError("");

        try {

            // Backend ko signup request bhejna
            const response = await fetch("/api/auth/register", {
                method: "POST",

                // JSON format me data bhejna
                headers: {
                    "Content-Type": "application/json",
                },

                // Signup form ka data bhejna
                body: JSON.stringify(signupData),
            });

            // Response ko JSON me convert karo
            const data = await readApiResponse(response);

            // Agar signup fail hua to error throw karo
            if (!response.ok)
                throw new Error(data.message || "Registration failed");

            // Success message
            alert("Account Created Successfully!");
            setLoginData({
                email: data.user.email,
                password: "",
            });
            setSignupData({
                name: "",
                email: "",
                password: "",
            });

            // Signup ke baad automatically Login tab open kar do
            setActiveTab("login");

        } catch (err) {

            // Error ko state me save karo
            setSignupError(err.message);
        }
    };


    // ================= UI START =================

    return (
        <main className="user-auth-page">
            <div className="container user-auth-container">
                <div className="card user-auth-card p-4">

                    {/* Website Logo */}
                    <div className="d-flex align-items-center gap-2 mb-4 justify-content-center user-auth-brand">
                        <span className="logo-i">
                            <i className="fa-solid fa-bolt"></i>
                        </span>

                        {/* Website Name */}
                        <h4 className="fw-bold mb-0 gt">
                            Instfy
                        </h4>
                    </div>


                    {/* Login aur Signup ke beech switch karne wale buttons */}
                    <div className="user-auth-tabs mb-4">

                        {/* Login Tab */}
                        <button
                            type="button"
                            className={`user-auth-tab ${
                                activeTab === "login" ? "is-active" : ""
                            }`}
                            onClick={() => setActiveTab("login")}
                        >
                            Log In
                        </button>

                        {/* Signup Tab */}
                        <button
                            type="button"
                            className={`user-auth-tab ${
                                activeTab === "signup" ? "is-active" : ""
                            }`}
                            onClick={() => setActiveTab("signup")}
                        >
                            Sign Up
                        </button>
                    </div>


                    {/* Agar activeTab login hai tabhi Login Form dikhega */}
                    {activeTab === "login" && (

                        // Login form submit hone par handleLoginSubmit chalega
                        <form onSubmit={handleLoginSubmit}>

                            {/* Error ho to alert dikhao */}
                            {loginError && (
                                <div className="alert user-auth-alert py-2 fs-7">
                                    {loginError}
                                </div>
                            )}

                            {/* Email Input */}
                            <div className="mb-3">
                                <label className="form-label small">
                                    Email address
                                </label>

                                <input
                                    className="form-control user-auth-input"
                                    type="email"
                                    name="email"
                                    value={loginData.email}
                                    onChange={handleLoginChange}
                                    placeholder="you@company.com"
                                    required
                                />
                            </div>

                            {/* Password Input */}
                            <div className="mb-3">
                                <label className="form-label small">
                                    Password
                                </label>

                                <input
                                    className="form-control user-auth-input"
                                    type="password"
                                    name="password"
                                    value={loginData.password}
                                    onChange={handleLoginChange}
                                    placeholder="********"
                                    required
                                />
                            </div>

                            {/* Forgot Password Link */}
                            <div className="text-end mb-3">
<<<<<<< HEAD
                                <Link
                                    to="/forgot-password"
                                    className="text-decoration-none small user auth link"
                                >
                                    Forgot password?
                                </Link>
=======
                                <a
                                    href="#forgot"
                                    className="text-decoration-none small user-auth-link"
                                >
                                    Forgot password?
                                </a>
>>>>>>> bd2c4970ea40a370b1ad4704a60486d67a9cedc7
                            </div>

                            {/* Login Button */}
                            <button
                                type="submit"
                                className="btn bgrd w-100 py-2 fw-semibold mb-3"
                            >
                                Log In
                            </button>

                            {/* Divider */}
                            <div className="user-auth-divider my-3">
                                <span>or continue with</span>
                            </div>

                            {/* Google Login */}
                            <button
                                type="button"
                                className="btn boc w-100 mb-2 btn-sm user-auth-oauth"
                                onClick={() => alert("Google Auth")}
                            >
                                Continue with Google
                            </button>

                            {/* GitHub Login */}
                            <button
                                type="button"
                                className="btn boc w-100 mb-3 btn-sm user-auth-oauth"
                                onClick={() => alert("GitHub Auth")}
                            >
                                Continue with GitHub
                            </button>

                            {/* Signup Tab open karega */}
                            <p className="text-center mt-3 small user-auth-muted">
                                Don't have an account?{" "}
                                <span
                                    className="user-auth-link cp"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => setActiveTab("signup")}
                                >
                                    Sign up free
                                </span>
                            </p>

                        </form>
                    )}


                    {/* Agar activeTab signup hai tab Signup Form dikhega */}
                    {activeTab === "signup" && (

                        <form onSubmit={handleSignupSubmit}>

                            {/* Signup Error */}
                            {signupError && (
                                <div className="alert user-auth-alert py-2 fs-7">
                                    {signupError}
                                </div>
                            )}

                            {/* Name Input */}
                            <div className="mb-3">
                                <label className="form-label small">
                                    Full name
                                </label>

                                <input
                                    className="form-control user-auth-input"
                                    type="text"
                                    name="name"
                                    value={signupData.name}
                                    onChange={handleSignupChange}
                                    placeholder="Jane Smith"
                                    required
                                />
                            </div>

                            {/* Email Input */}
                            <div className="mb-3">
                                <label className="form-label small">
                                    Email
                                </label>

                                <input
                                    className="form-control user-auth-input"
                                    type="email"
                                    name="email"
                                    value={signupData.email}
                                    onChange={handleSignupChange}
                                    placeholder="you@company.com"
                                    required
                                />
                            </div>

                            {/* Password Input */}

                            <div className="mb-3">
                                <label className="form-label small">Password</label>
                                
                                {/* Bootstrap input-group se icon aur input ek line me aa jate hain */}
                                <div className="input-group relative-position">
                                    <input
                                    className="form-control user-auth-input"
                                    // 🌟 MAGIC LINE: Agar showPassword true hai toh 'text' dikhao, nahi toh 'password'
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    // Login form ke liye loginData.password use karein, Signup ke liye signupData.password
                                    value={activeTab === "login" ? loginData.password : signupData.password}
                                    onChange={activeTab === "login" ? handleLoginChange : handleSignupChange}
                                    placeholder="Min. 8 characters"
                                    required
                                    style={{ borderRight: "none" }} // Icon ke sath smoothly jodne ke liye right border hataya
                                    />
                                    
                                    {/* Eye Icon Button */}
                                    <button
                                    className="btn btn-outline-secondary d-flex align-items-center justify-content-center"
                                    type="button"
                                    style={{
                                        borderLeft: "none",
                                        backgroundColor: "var(--bs-body-bg)", // Form input jaisa background rakhne ke liye
                                        borderColor: "#dee2e6"
                                    }}
                                    // Click hone par true ko false aur false ko true karega
                                    onClick={() => setShowPassword(!showPassword)}
                                    >
                                    {/* 🌟 ICON CONDITION: Agar showPassword true hai toh aankh khuli (eye-slash), nahi toh normal eye */}
                                    <i className={`fa-solid ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
                                    </button>
                                </div>
                                </div>

                            {/* Signup Button */}
                            <button
                                type="submit"
                                className="btn bgrd w-100 py-2 fw-semibold mb-3">
                                Create Free Account
                                
                            </button>

                            {/* Terms & Conditions */}
                            <p className="text-center mt-3 small user-auth-muted">
                                By signing up, you agree to our{" "}
                                <a href="#terms" className="user-auth-link">
                                    Terms
                                </a>
                            </p>

                        </form>
                    )}

                </div>
            </div>
        </main>
    );
}

export default Userlogin;
