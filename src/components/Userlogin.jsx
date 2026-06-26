import React, { useState } from "react";

function Userlogin() {

    // Ye state decide karti hai ki Login form dikhega ya Signup form
    // Default me Login form open hoga
    const [activeTab, setActiveTab] = useState("login");


    // ================= LOGIN STATES =================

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
            const data = await response.json();

            // Agar response success nahi hai to error throw karo
            if (!response.ok)
                throw new Error(data.message || "Invalid credentials");

            // Login success hone par token browser me save karna
            localStorage.setItem("token", data.token);

            // Success message
            alert("Login Successful!");

        } catch (err) {

            // Agar error aaye to usko screen par dikhao
            setLoginError(err.message);
        }
    };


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
            const data = await response.json();

            // Agar signup fail hua to error throw karo
            if (!response.ok)
                throw new Error(data.message || "Registration failed");

            // Success message
            alert("Account Created Successfully!");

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
                                <a
                                    href="#forgot"
                                    className="text-decoration-none small user-auth-link"
                                >
                                    Forgot password?
                                </a>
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
                                    Work email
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
                                <label className="form-label small">
                                    Password
                                </label>

                                <input
                                    className="form-control user-auth-input"
                                    type="password"
                                    name="password"
                                    value={signupData.password}
                                    onChange={handleSignupChange}
                                    placeholder="Min. 8 characters"
                                    required
                                />
                            </div>

                            {/* Signup Button */}
                            <button
                                type="submit"
                                className="btn bgrd w-100 py-2 fw-semibold mb-3"
                            >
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