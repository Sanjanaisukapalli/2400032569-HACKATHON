// src/pages/WeeklySummary.jsx
import React from "react";

const WeeklySummary = () => {
  return (
    <section className="card">
      <h1>Weekly Summary</h1>
      <p className="subtitle">
        Sample weekly diet performance overview. In a future version, this can
        be filled using stored daily logs.
      </p>

      <div className="summary-grid">
        <div className="summary-card">
          <h3>Overview (Demo)</h3>
          <p>
            <strong>Balanced days:</strong> 4 / 7
          </p>
          <p>
            <strong>Days low in Protein:</strong> 2
          </p>
          <p>
            <strong>Days low in Iron:</strong> 3
          </p>
          <p>
            <strong>Overall weekly score:</strong> Good ✅
          </p>
        </div>

        <div className="summary-card">
          <h3>Recommendations</h3>
          <ul className="profile-list">
            <li>Add 1 extra protein item on low-protein days.</li>
            <li>Include leafy vegetables 3–4 times per week.</li>
            <li>Give one seasonal fruit daily as a snack.</li>
          </ul>
        </div>
      </div>

      {/* Demo weekly table */}
      <div className="section">
        <h2>Day-wise Nutrient Status (Demo)</h2>
        <p className="info">
          This table shows an example of how weekly tracking can look.
        </p>
        <table className="table">
          <thead>
            <tr>
              <th>Day</th>
              <th>Protein</th>
              <th>Calcium</th>
              <th>Iron</th>
              <th>Vitamin A</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Monday</td>
              <td>OK</td>
              <td>OK</td>
              <td>Low</td>
              <td>OK</td>
              <td>⚠ Add spinach / jaggery</td>
            </tr>
            <tr>
              <td>Tuesday</td>
              <td>OK</td>
              <td>OK</td>
              <td>OK</td>
              <td>OK</td>
              <td>✅ Balanced</td>
            </tr>
            <tr>
              <td>Wednesday</td>
              <td>Low</td>
              <td>OK</td>
              <td>OK</td>
              <td>OK</td>
              <td>⚠ Add dal / paneer</td>
            </tr>
            <tr>
              <td>Thursday</td>
              <td>OK</td>
              <td>Low</td>
              <td>OK</td>
              <td>OK</td>
              <td>⚠ Add milk / curd</td>
            </tr>
            <tr>
              <td>Friday</td>
              <td>OK</td>
              <td>OK</td>
              <td>OK</td>
              <td>Low</td>
              <td>⚠ Add carrot / pumpkin</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default WeeklySummary;
