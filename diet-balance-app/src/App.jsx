// src/App.jsx
import React, { useState } from "react";
import Login from "./pages/Login.jsx";
import UserDashboard from "./pages/UserDashboard.jsx";
import UserProfile from "./pages/UserProfile.jsx";
import WeeklySummary from "./pages/WeeklySummary.jsx";
import FoodGuide from "./pages/FoodGuide.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import AdminReports from "./pages/AdminReports.jsx";

const App = () => {
  const [user, setUser] = useState(null); // { name, role }
  const [activePage, setActivePage] = useState("dashboard");

  const handleLogin = (name, role) => {
    setUser({ name, role });
    setActivePage(role === "admin" ? "adminDashboard" : "dashboard");
  };

  const handleLogout = () => {
    setUser(null);
    setActivePage("dashboard");
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  const isAdmin = user.role === "admin";

  const renderPage = () => {
    if (isAdmin) {
      if (activePage === "adminDashboard") return <AdminDashboard />;
      if (activePage === "adminReports") return <AdminReports />;
      return <AdminDashboard />;
    } else {
      if (activePage === "dashboard") return <UserDashboard />;
      if (activePage === "profile") return <UserProfile userName={user.name} />;
      if (activePage === "weekly") return <WeeklySummary />;
      if (activePage === "foodGuide") return <FoodGuide />;
      return <UserDashboard />;
    }
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h2 className="app-title">Diet Balance</h2>
          <p className="app-subtitle">
            Logged in as {user.name} ({isAdmin ? "Admin" : "User"})
          </p>
        </div>
        <button className="secondary" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <nav className="app-nav">
        {isAdmin ? (
          <>
            <button
              className={activePage === "adminDashboard" ? "nav-btn active" : "nav-btn"}
              onClick={() => setActivePage("adminDashboard")}
            >
              Food Database
            </button>
            <button
              className={activePage === "adminReports" ? "nav-btn active" : "nav-btn"}
              onClick={() => setActivePage("adminReports")}
            >
              Reports
            </button>
          </>
        ) : (
          <>
            <button
              className={activePage === "dashboard" ? "nav-btn active" : "nav-btn"}
              onClick={() => setActivePage("dashboard")}
            >
              Dashboard
            </button>
            <button
              className={activePage === "profile" ? "nav-btn active" : "nav-btn"}
              onClick={() => setActivePage("profile")}
            >
              Profile
            </button>
            <button
              className={activePage === "weekly" ? "nav-btn active" : "nav-btn"}
              onClick={() => setActivePage("weekly")}
            >
              Weekly Summary
            </button>
            <button
              className={activePage === "foodGuide" ? "nav-btn active" : "nav-btn"}
              onClick={() => setActivePage("foodGuide")}
            >
              Food Guide
            </button>
          </>
        )}
      </nav>

      <main className="app-main">{renderPage()}</main>
    </div>
  );
};

export default App;
