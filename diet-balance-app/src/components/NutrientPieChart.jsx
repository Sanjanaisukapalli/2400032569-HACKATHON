import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#60a5fa", "#34d399", "#f97316", "#d946ef"]; // pastel nutrient colors

const NutrientPieChart = ({ data }) => {
  return (
    <div className="card" style={{ marginTop: "1rem" }}>
      <h2 style={{ marginBottom: "0.6rem" }}>Nutrient Distribution</h2>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            dataKey="value"
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={95}
            fill="#8884d8"
            label={({ name }) => name}
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default NutrientPieChart;
