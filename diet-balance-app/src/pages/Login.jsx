// src/pages/Login.jsx
import React, { useState } from "react";
import { speak } from "../utils/speech.js";

const Login = ({ onLogin }) => {
  const [userName, setUserName] = useState("");
  const [role, setRole] = useState("user");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // simple validations
    if (!userName.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (role === "admin" && password !== "admin123") {
      setError("Incorrect admin password.");
      return;
    }

    setError("");

    // Pass to App.jsx (make sure App expects (name, role))
    onLogin(userName, role);

    // Voice welcome
    speak(`Welcome ${userName}. You are logged in as ${role}.`);
  };

  return (
    <div className="login-body">
      <div className="login-container">
        <div className="login-card">
          <h1 className="login-title">FEDF-PS23: Diet Balance</h1>
          <p className="login-subtitle">
            Sign in as a User or Admin to continue.
          </p>

          <form onSubmit={handleSubmit} className="login-form">
            {/* NAME */}
            <label>
              Name:
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Enter your name"
              />
            </label>

            {/* ROLE */}
            <label>
              Role:
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="user">User (Child / Parent)</option>
                <option value="admin">Admin</option>
              </select>
            </label>

            {/* ADMIN PASSWORD */}
            {role === "admin" && (
              <label>
                Admin Password:
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                />
              </label>
            )}

            {/* ERROR MESSAGE */}
            {error && <div className="login-error">{error}</div>}

            {/* SUBMIT BUTTON */}
            <button type="submit" className="login-button">
              Continue
            </button>
          </form>

          <p className="login-hint">
            Demo credentials: <br />
            <strong>Admin password = admin123</strong>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
