const meals = {
  breakfast: [
    {
      name: "Oatmeal & Berries",
      serving: "1 bowl (200g)",
      calories: 350,
    },
    {
      name: "Boiled Eggs",
      serving: "2 large eggs",
      calories: 140,
    },
  ],

  lunch: [
    {
      name: "Grilled Chicken Breast",
      serving: "150g",
      calories: 250,
    },
    {
      name: "Brown Rice",
      serving: "1 cup cooked (150g)",
      calories: 215,
    },
    {
      name: "Steamed Mixed Vegetables",
      serving: "1 cup",
      calories: 80,
    },
  ],

  dinner: [
    {
      name: "Baked Salmon",
      serving: "150g",
      calories: 300,
    },
    {
      name: "Sweet Potato",
      serving: "1 medium (180g)",
      calories: 160,
    },
    {
      name: "Green Salad (olive oil & lemon)",
      serving: "1 bowl",
      calories: 120,
    },
  ],

  extras: [
    {
      name: "Greek Yogurt (Low Fat)",
      serving: "170g",
      calories: 120,
    },
    {
      name: "Almonds",
      serving: "20g (small handful)",
      calories: 120,
    },
    {
      name: "Apple",
      serving: "1 medium",
      calories: 95,
    },
  ],
};

export function getCaloriesOf(mealSection) {
  let totalCalories = 0;

  mealSection.forEach((meal) => {
    totalCalories += meal.calories;
  });

  return totalCalories;
}

export function getAllCalories() {
  return (
    getCaloriesOf(meals.breakfast) +
    getCaloriesOf(meals.lunch) +
    getCaloriesOf(meals.dinner) +
    getCaloriesOf(meals.extras)
  );
}

export default meals;
