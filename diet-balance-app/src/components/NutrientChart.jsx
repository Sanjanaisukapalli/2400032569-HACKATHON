import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Bar,
} from "recharts";

const NutrientChart = ({ totals, rec }) => {
  const data = [
    {
      name: "Protein",
      Intake: totals.protein,
      Recommended: rec.protein,
      unit: "g",
    },
    {
      name: "Calcium",
      Intake: totals.calcium,
      Recommended: rec.calcium,
      unit: "mg",
    },
    {
      name: "Iron",
      Intake: totals.iron,
      Recommended: rec.iron,
      unit: "mg",
    },
    {
      name: "Vitamin A",
      Intake: totals.vitaminA,
      Recommended: rec.vitaminA,
      unit: "µg",
    },
  ];

  return (
    <div className="chart-card">
      <h3>Nutrient Intake vs Recommendation</h3>
      <p className="chart-subtitle">
        Blue = Intake, Pink = Recommended target
      </p>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip
              formatter={(value, name, props) =>
                `${value.toFixed ? value.toFixed(1) : value} ${
                  props.payload.unit
                }`
              }
            />
            <Legend />
            <Bar dataKey="Intake" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Recommended" fill="#ec4899" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default NutrientChart;