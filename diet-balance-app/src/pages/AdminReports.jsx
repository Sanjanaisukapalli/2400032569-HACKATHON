// src/pages/AdminReports.jsx
import React from "react";

const AdminReports = () => {
  return (
    <section className="card">
      <h1>Admin – Reports & Insights</h1>
      <p className="subtitle">
        High-level overview of how the diet tracking system can be monitored by
        teachers, nutritionists or parents.
      </p>

      {/* Summary cards */}
      <div className="summary-grid">
        <div className="summary-card">
          <h3>System Overview (Demo)</h3>
          <ul className="profile-list">
            <li>✔ Default foods: predefined in the application code.</li>
            <li>✔ Admin foods: created & maintained by the admin.</li>
            <li>✔ User logs: used to compute daily intake and deficits.</li>
          </ul>
        </div>

        <div className="summary-card">
          <h3>How reports help?</h3>
          <ul className="profile-list">
            <li>Identify common nutrient deficits across children.</li>
            <li>Plan school menus or home diet plans accordingly.</li>
            <li>Track impact of interventions over weeks or months.</li>
          </ul>
        </div>
      </div>

      {/* Sample deficit report */}
      <div className="section">
        <h2>Sample Nutrient Deficit Report (Demo)</h2>
        <p className="info">
          This is a static example. In a future version, this can be generated
          from real user data stored in a backend database.
        </p>

        <table className="table small">
          <thead>
            <tr>
              <th>Nutrient</th>
              <th>Common Reason</th>
              <th>Possible Impact</th>
              <th>Diet Suggestions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Protein</td>
              <td>Skipping dal / milk, less pulses</td>
              <td>Poor growth, low energy</td>
              <td>Include dal, eggs, paneer, sprouts daily.</td>
            </tr>
            <tr>
              <td>Calcium</td>
              <td>Less milk / curd intake</td>
              <td>Weak bones, dental issues</td>
              <td>2–3 servings of milk / curd / paneer or ragi.</td>
            </tr>
            <tr>
              <td>Iron</td>
              <td>Low leafy vegetables, low jaggery</td>
              <td>Tiredness, poor concentration in class</td>
              <td>
                Add spinach, beans, jaggery, dates 3–4 times a week.
              </td>
            </tr>
            <tr>
              <td>Vitamin A</td>
              <td>Less coloured vegetables & fruits</td>
              <td>Weak eyesight, low immunity</td>
              <td>
                Add carrot, pumpkin, mango, papaya and green vegetables.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Export / future scope */}
      <div className="section">
        <h2>Future Reporting Features</h2>
        <ul className="profile-list">
          <li>📄 Export reports as PDF for parent meetings.</li>
          <li>📊 Graphical weekly / monthly nutrient trends per child.</li>
          <li>🏫 Class-wise or school-wise nutrition dashboards.</li>
          <li>☁ Connect with a cloud database for real-time analytics.</li>
        </ul>
      </div>
    </section>
  );
};

export default AdminReports;
