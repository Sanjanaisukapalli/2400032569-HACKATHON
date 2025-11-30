// src/pages/UserDashboard.jsx
import React, { useState, useEffect } from "react";
import {
  defaultFoods,
  recommendationsByAgeGroup,
} from "../data/nutrients.js";
import NutrientPieChart from "../components/NutrientPieChart.jsx";
import { speak, stopSpeaking } from "../utils/speech.js";

const UserDashboard = () => {
  const ageKeys = Object.keys(recommendationsByAgeGroup);
  const [ageGroup, setAgeGroup] = useState(ageKeys[0] || "");
  const [selectedFood, setSelectedFood] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [foods, setFoods] = useState(defaultFoods);
  const [entries, setEntries] = useState([]);

  //useEffect(() => {
    //fetch("http://localhost:5000/api/foods")
      //.then((res) => res.json())
      //.then((data) => {
        //if (Array.isArray(data) && data.length > 0) setFoods(data);
        //else setFoods(defaultFoods);
      //})
      //.catch(() => setFoods(defaultFoods));
  //}, []);

  const addEntry = () => {
    if (!selectedFood) return;
    const food = foods.find((f) => String(f.id) === String(selectedFood));
    if (!food) return;

    const qty = Number(quantity) || 1;
    const newEntry = {
      id: Date.now(),
      name: food.name,
      qty,
      protein: (food.protein || 0) * qty,
      calcium: (food.calcium || 0) * qty,
      iron: (food.iron || 0) * qty,
      vitaminA: (food.vitaminA || 0) * qty,
    };
    setEntries((prev) => [...prev, newEntry]);
  };

  const deleteEntry = (id) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const totalProtein = entries.reduce((a, b) => a + (b.protein || 0), 0);
  const totalCalcium = entries.reduce((a, b) => a + (b.calcium || 0), 0);
  const totalIron = entries.reduce((a, b) => a + (b.iron || 0), 0);
  const totalVitA = entries.reduce((a, b) => a + (b.vitaminA || 0), 0);

  const rec = recommendationsByAgeGroup[ageGroup] || {
    protein: 1,
    calcium: 1,
    iron: 1,
    vitaminA: 1,
  };

  const pieData = [
    { name: "Protein", value: totalProtein },
    { name: "Calcium", value: totalCalcium },
    { name: "Iron", value: totalIron },
    { name: "Vitamin A", value: totalVitA },
  ];

  return (
    <section className="card">
      <h1>User – Daily Diet Check</h1>
      <p className="subtitle">
        Analyze dietary habits for children & adolescents and detect nutrient deficits.
      </p>

      <div className="section">
        <label>
          Select Age Group:
          <select
            value={ageGroup}
            onChange={(e) => setAgeGroup(e.target.value)}
          >
            {ageKeys.map((age) => (
              <option key={age} value={age}>
                {age}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="section">
        <h2>Log Today's Food</h2>
        <div className="form-grid">
          <label>
            Food:
            <select
              value={selectedFood}
              onChange={(e) => setSelectedFood(e.target.value)}
            >
              <option value="">Select food</option>
              {foods.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Quantity (servings):
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </label>

          <button type="button" onClick={addEntry}>
            Add to log
          </button>
        </div>
      </div>

      <div className="section">
        <h2>Today's Food Items</h2>
        <table className="table small">
          <thead>
            <tr>
              <th>Food</th>
              <th>Qty</th>
              <th>Protein</th>
              <th>Calcium</th>
              <th>Iron</th>
              <th>Vitamin A</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {entries.length === 0 && (
              <tr>
                <td colSpan="7">No items logged yet.</td>
              </tr>
            )}
            {entries.map((e) => (
              <tr key={e.id}>
                <td>{e.name}</td>
                <td>{e.qty}</td>
                <td>{e.protein}</td>
                <td>{e.calcium}</td>
                <td>{e.iron}</td>
                <td>{e.vitaminA}</td>
                <td>
                  <button
                    className="danger"
                    type="button"
                    onClick={() => deleteEntry(e.id)}
                  >
                    X
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="section">
        <h2>Daily Progress</h2>
        <div className="progress-grid">
          <div className="progress-row">
            <div className="progress-header">
              <span>Protein</span>
              <span>
                {totalProtein} / {rec.protein} g
              </span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill protein"
                style={{
                  width: `${Math.min(
                    (totalProtein / rec.protein) * 100,
                    100
                  )}%`,
                }}
              />
            </div>
          </div>

          <div className="progress-row">
            <div className="progress-header">
              <span>Calcium</span>
              <span>
                {totalCalcium} / {rec.calcium} mg
              </span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill calcium"
                style={{
                  width: `${Math.min(
                    (totalCalcium / rec.calcium) * 100,
                    100
                  )}%`,
                }}
              />
            </div>
          </div>

          <div className="progress-row">
            <div className="progress-header">
              <span>Iron</span>
              <span>
                {totalIron} / {rec.iron} mg
              </span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill iron"
                style={{
                  width: `${Math.min(
                    (totalIron / rec.iron) * 100,
                    100
                  )}%`,
                }}
              />
            </div>
          </div>

          <div className="progress-row">
            <div className="progress-header">
              <span>Vitamin A</span>
              <span>
                {totalVitA} / {rec.vitaminA} µg
              </span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill vitamina"
                style={{
                  width: `${Math.min(
                    (totalVitA / rec.vitaminA) * 100,
                    100
                  )}%`,
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <button
          className="secondary"
          type="button"
          onClick={() =>
            speak(
              `Here is your nutrient summary.
              You consumed ${totalProtein} grams of protein,
              ${totalCalcium} milligrams of calcium,
              ${totalIron} milligrams of iron,
              and ${totalVitA} micrograms of vitamin A.
              Keep going and eat healthy foods!`
            )
          }
        >
          🔊 Read Summary
        </button>
        <button
          className="danger"
          type="button"
          onClick={stopSpeaking}
          style={{ marginLeft: "0.5rem" }}
        >
          ⏹ Stop Voice
        </button>
      </div>

      <NutrientPieChart data={pieData} />
    </section>
  );
};

export default UserDashboard;
