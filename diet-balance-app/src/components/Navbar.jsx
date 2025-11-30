// src/components/Navbar.jsx
import React from "react";

const Navbar = ({ activePage, onChangePage, role, userName, onLogout }) => {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <div className="navbar-logo">🍎</div>
        <div className="navbar-title-block">
          <div className="navbar-title">FEDF-PS23 Diet Balance</div>
          <div className="navbar-subtitle">
            Smart diet monitoring for children & teens
          </div>
        </div>
      </div>

      <nav className="navbar-center">
        {role === "user" && (
          <>
            <button
              className={
                activePage === "userDashboard" ? "nav-link active" : "nav-link"
              }
              onClick={() => onChangePage("userDashboard")}
            >
              Dashboard
            </button>
            <button
              className={
                activePage === "userProfile" ? "nav-link active" : "nav-link"
              }
              onClick={() => onChangePage("userProfile")}
            >
              Profile
            </button>
            <button
              className={
                activePage === "weeklySummary" ? "nav-link active" : "nav-link"
              }
              onClick={() => onChangePage("weeklySummary")}
            >
              Weekly Summary
            </button>
            <button
              className={
                activePage === "foodGuide" ? "nav-link active" : "nav-link"
              }
              onClick={() => onChangePage("foodGuide")}
            >
              Food Guide
            </button>
          </>
        )}

        {role === "admin" && (
          <>
            <button
              className={
                activePage === "adminDashboard" ? "nav-link active" : "nav-link"
              }
              onClick={() => onChangePage("adminDashboard")}
            >
              Food Database
            </button>
            <button
              className={
                activePage === "adminReports" ? "nav-link active" : "nav-link"
              }
              onClick={() => onChangePage("adminReports")}
            >
              Reports
            </button>
          </>
        )}
      </nav>

      <div className="navbar-right">
        <div className="navbar-user-info">
          <div className="navbar-user-name">{userName}</div>
          <div className="navbar-user-role">
            {role === "admin" ? "Admin" : "User"}
          </div>
        </div>
        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;
