// src/pages/FoodGuide.jsx
import React from "react";
import { speak } from "../utils/speech.js";

const FoodGuide = () => {
  const proteinFoods = [
    "Eggs",
    "Paneer",
    "Milk",
    "Curd",
    "Lentils (Dal)",
    "Sprouts",
  ];

  const calciumFoods = [
    "Milk",
    "Curd",
    "Paneer",
    "Ragi",
    "Sesame seeds",
    "Leafy greens",
  ];

  const ironFoods = [
    "Spinach",
    "Beans",
    "Jaggery",
    "Dates",
    "Egg yolk",
    "Groundnuts",
  ];

  const vitaminAFoods = [
    "Carrot",
    "Pumpkin",
    "Mango",
    "Papaya",
    "Spinach",
    "Drumstick leaves",
  ];

  return (
    <section className="card">
      <h1>Food Guide</h1>
      <p className="subtitle">
        A colorful guide for balancing nutrients using everyday foods.
      </p>

      {/* Voice button */}
      <button
        className="secondary"
        style={{ marginBottom: "1rem" }}
        onClick={() =>
          speak(
            "This is your food guide. Protein foods include eggs, milk, paneer, dal and sprouts. Calcium foods include milk, curd, paneer and ragi. Iron foods include spinach, jaggery, beans and groundnuts. Vitamin A foods include carrots, pumpkin, mango and papaya."
          )
        }
      >
        🔊 Hear Food Guide
      </button>

      <div className="food-grid">
        <div className="food-card">
          <h2 className="food-title protein">Protein-rich Foods</h2>
          <ul className="food-list">
            {proteinFoods.map((f) => (
              <li key={f} className="food-pill">
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="food-card">
          <h2 className="food-title calcium">Calcium-rich Foods</h2>
          <ul className="food-list">
            {calciumFoods.map((f) => (
              <li key={f} className="food-pill">
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="food-card">
          <h2 className="food-title iron">Iron-rich Foods</h2>
          <ul className="food-list">
            {ironFoods.map((f) => (
              <li key={f} className="food-pill">
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="food-card">
          <h2 className="food-title vitamina">Vitamin A-rich Foods</h2>
          <ul className="food-list">
            {vitaminAFoods.map((f) => (
              <li key={f} className="food-pill">
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default FoodGuide;
