// src/data/nutrients.js

// Default foods used in the app (base data)
export const defaultFoods = [
  {
    id: 1,
    name: "Milk (1 cup)",
    group: "Dairy",
    protein: 8,
    calcium: 300,
    iron: 0,
    vitaminA: 150,
  },
  {
    id: 2,
    name: "Egg (1)",
    group: "Protein",
    protein: 6,
    calcium: 30,
    iron: 1,
    vitaminA: 80,
  },
  {
    id: 3,
    name: "Rice (1 cup cooked)",
    group: "Cereals",
    protein: 4,
    calcium: 10,
    iron: 0.3,
    vitaminA: 0,
  },
  {
    id: 4,
    name: "Dal (1 cup)",
    group: "Protein",
    protein: 12,
    calcium: 50,
    iron: 2.5,
    vitaminA: 0,
  },
  {
    id: 5,
    name: "Chapati (1 medium)",
    group: "Cereals",
    protein: 3,
    calcium: 20,
    iron: 0.8,
    vitaminA: 0,
  },
  {
    id: 6,
    name: "Spinach (1 katori)",
    group: "Vegetable",
    protein: 2,
    calcium: 70,
    iron: 2,
    vitaminA: 280,
  },
  {
    id: 7,
    name: "Carrot (1 medium)",
    group: "Vegetable",
    protein: 1,
    calcium: 33,
    iron: 0.3,
    vitaminA: 430,
  },
  {
    id: 8,
    name: "Banana (1 medium)",
    group: "Fruit",
    protein: 1,
    calcium: 6,
    iron: 0.3,
    vitaminA: 20,
  },
];

// Recommended daily intake by age group
// (Can be adjusted based on guidelines)
export const recommendationsByAgeGroup = {
  child: {
    // approx 5–12 yrs
    protein: 30,     // grams
    calcium: 600,    // mg
    iron: 7,         // mg
    vitaminA: 500,   // µg
  },
  teen: {
    // approx 13–18 yrs
    protein: 45,     // grams
    calcium: 1000,   // mg
    iron: 12,        // mg
    vitaminA: 700,   // µg
  },
};
