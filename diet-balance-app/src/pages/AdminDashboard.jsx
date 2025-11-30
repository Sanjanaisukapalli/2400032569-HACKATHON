// src/pages/AdminDashboard.jsx
import React, { useEffect, useState } from "react";
import { defaultFoods } from "../data/nutrients.js";

const AdminDashboard = () => {
  const [adminFoods, setAdminFoods] = useState([]);
  const [form, setForm] = useState({
    name: "",
    group: "",
    protein: "",
    calcium: "",
    iron: "",
    vitaminA: "",
  });
  const [editingId, setEditingId] = useState(null); // null = create mode

  // READ: load admin foods from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("adminFoods");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setAdminFoods(parsed);
      } catch (e) {
        console.error("Error parsing adminFoods from localStorage", e);
      }
    }
  }, []);

  // helper to save to state + localStorage
  const saveToStorage = (foods) => {
    setAdminFoods(foods);
    localStorage.setItem("adminFoods", JSON.stringify(foods));
  };

  // handle form input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // CREATE or UPDATE on form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.group.trim()) {
      alert("Please enter at least Name and Group");
      return;
    }

    const payload = {
      name: form.name.trim(),
      group: form.group.trim(),
      protein: Number(form.protein) || 0,
      calcium: Number(form.calcium) || 0,
      iron: Number(form.iron) || 0,
      vitaminA: Number(form.vitaminA) || 0,
    };

    if (editingId === null) {
      // CREATE
      const newFood = {
        id: Date.now(),
        ...payload,
      };
      const updated = [...adminFoods, newFood];
      saveToStorage(updated);
    } else {
      // UPDATE
      const updated = adminFoods.map((f) =>
        f.id === editingId ? { ...f, ...payload } : f
      );
      saveToStorage(updated);
    }

    // reset form & mode
    setForm({
      name: "",
      group: "",
      protein: "",
      calcium: "",
      iron: "",
      vitaminA: "",
    });
    setEditingId(null);
  };

  // load selected food into form for editing
  const handleEdit = (food) => {
    setForm({
      name: food.name,
      group: food.group,
      protein: food.protein.toString(),
      calcium: food.calcium.toString(),
      iron: food.iron.toString(),
      vitaminA: food.vitaminA.toString(),
    });
    setEditingId(food.id);
  };

  // DELETE
  const handleDelete = (id) => {
    const updated = adminFoods.filter((f) => f.id !== id);
    saveToStorage(updated);
    if (editingId === id) {
      setEditingId(null);
      setForm({
        name: "",
        group: "",
        protein: "",
        calcium: "",
        iron: "",
        vitaminA: "",
      });
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm({
      name: "",
      group: "",
      protein: "",
      calcium: "",
      iron: "",
      vitaminA: "",
    });
  };

  const totalDefault = defaultFoods.length;
  const totalAdmin = adminFoods.length;
  const totalFoods = totalDefault + totalAdmin;

  return (
    <section className="card">
      <h1>Admin – Food Database (CRUD)</h1>
      <p className="subtitle">
        Create, Read, Update and Delete food items that are used in the user
        nutrient calculations.
      </p>

      {/* summary cards */}
      <div className="summary-grid">
        <div className="summary-card">
          <h3>Database Summary</h3>
          <p>
            <strong>Total foods:</strong> {totalFoods}
          </p>
          <p>
            <strong>Default foods:</strong> {totalDefault}
          </p>
          <p>
            <strong>Admin foods:</strong> {totalAdmin}
          </p>
          <p className="info">
            Default foods are built into the app. Admin foods are created and
            stored locally in this browser.
          </p>
        </div>

        <div className="summary-card">
          <h3>How this helps?</h3>
          <ul className="profile-list">
            <li>✔ Customize food list for school / region.</li>
            <li>✔ Keep nutrient values updated.</li>
            <li>✔ Improve accuracy of deficiency detection.</li>
          </ul>
        </div>
      </div>

      {/* CREATE / UPDATE form */}
      <div className="section">
        <h2>{editingId ? "Update Food Item" : "Add New Food Item"}</h2>
        <p className="info">
          Enter nutrient values per serving (e.g., 1 cup, 1 piece).
        </p>

        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Name:
            <input
              type="text"
              name="name"
              placeholder="e.g. Paneer curry (1 cup)"
              value={form.name}
              onChange={handleChange}
            />
          </label>

          <label>
            Group:
            <input
              type="text"
              name="group"
              placeholder="e.g. Dairy / Protein / Cereal"
              value={form.group}
              onChange={handleChange}
            />
          </label>

          <label>
            Protein (g):
            <input
              type="number"
              name="protein"
              value={form.protein}
              onChange={handleChange}
            />
          </label>

          <label>
            Calcium (mg):
            <input
              type="number"
              name="calcium"
              value={form.calcium}
              onChange={handleChange}
            />
          </label>

          <label>
            Iron (mg):
            <input
              type="number"
              name="iron"
              step="0.1"
              value={form.iron}
              onChange={handleChange}
            />
          </label>

          <label>
            Vitamin A (µg):
            <input
              type="number"
              name="vitaminA"
              value={form.vitaminA}
              onChange={handleChange}
            />
          </label>

          <div style={{ display: "flex", gap: "0.6rem", marginTop: "0.5rem" }}>
            <button type="submit">
              {editingId ? "Update Food" : "Save Food"}
            </button>
            {editingId && (
              <button
                type="button"
                className="secondary"
                onClick={handleCancelEdit}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* READ + UPDATE + DELETE table */}
      <div className="section">
        <h2>Food Items in System</h2>
        <p className="info">
          Default foods are read-only. Admin foods support full CRUD (edit /
          delete).
        </p>

        <table className="table small">
          <thead>
            <tr>
              <th>Name</th>
              <th>Group</th>
              <th>Protein (g)</th>
              <th>Calcium (mg)</th>
              <th>Iron (mg)</th>
              <th>Vit A (µg)</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {/* Default foods (READ only) */}
            {defaultFoods.map((f) => (
              <tr key={`default-${f.id}`}>
                <td>{f.name}</td>
                <td>{f.group}</td>
                <td>{f.protein}</td>
                <td>{f.calcium}</td>
                <td>{f.iron}</td>
                <td>{f.vitaminA}</td>
                <td>Default</td>
              </tr>
            ))}

            {/* Admin foods (full CRUD) */}
            {adminFoods.map((f) => (
              <tr key={`admin-${f.id}`}>
                <td>{f.name}</td>
                <td>{f.group}</td>
                <td>{f.protein}</td>
                <td>{f.calcium}</td>
                <td>{f.iron}</td>
                <td>{f.vitaminA}</td>
                <td>
                  <button
                    type="button"
                    className="secondary"
                    style={{ marginRight: "0.3rem" }}
                    onClick={() => handleEdit(f)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="danger"
                    onClick={() => handleDelete(f.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {totalFoods === 0 && (
              <tr>
                <td colSpan="7">No foods in database yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default AdminDashboard;
