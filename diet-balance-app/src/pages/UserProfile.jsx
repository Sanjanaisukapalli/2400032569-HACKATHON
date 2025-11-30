// src/pages/UserProfile.jsx
import React from "react";

const UserProfile = ({ userName }) => {
  const displayName = userName || "User";

  return (
    <section className="card">
      <h1>User Profile</h1>
      <p className="subtitle">
        Basic information and healthy habits overview for {displayName}.
      </p>

      <div className="summary-grid">
        {/* Profile details card */}
        <div className="summary-card">
          <h3>Profile Details</h3>
          <p>
            <strong>Name:</strong> {displayName}
          </p>
          <p>
            <strong>Role:</strong> Child / Parent
          </p>
          <p>
            <strong>Goal:</strong> Maintain balanced daily diet and avoid
            nutrient deficits.
          </p>
        </div>

        {/* Daily targets card */}
        <div className="summary-card">
          <h3>Health Focus</h3>
          <ul className="profile-list">
            <li>✔ Include at least 1 fruit and 1 vegetable every day.</li>
            <li>✔ Add a protein source in every main meal.</li>
            <li>✔ Drink 6–8 glasses of water.</li>
            <li>✔ Limit junk food and sugary drinks.</li>
          </ul>
        </div>
      </div>

      {/* Badges */}
      <div className="section">
        <h2>Streak & Badges (Demo)</h2>
        <p className="info">
          These badges show how consistent the user is with healthy habits
          (sample view for hackathon; can be made dynamic in future).
        </p>

        <div className="profile-badge-row">
          <div className="badge badge-green">Hydration Hero 💧</div>
          <div className="badge badge-blue">Protein Power 💪</div>
          <div className="badge badge-orange">Veggie Star 🥕</div>
        </div>
      </div>

      {/* Quick tips */}
      <div className="section">
        <h2>Quick Daily Tips</h2>
        <div className="two-column-grid">
          <ul className="profile-list">
            <li>🕒 Eat meals on time, avoid skipping breakfast.</li>
            <li>🥛 Prefer milk / buttermilk instead of soft drinks.</li>
            <li>🍚 Combine rice/roti with dal or curd for better balance.</li>
          </ul>
          <ul className="profile-list">
            <li>🍎 Keep a small fruit like banana or apple for snacks.</li>
            <li>🥬 Add a handful of leafy vegetables in lunch or dinner.</li>
            <li>😴 Sleep for 7–8 hours for proper growth.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default UserProfile;
