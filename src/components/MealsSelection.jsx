import { useState } from "react";

export default function MealsSelection() {
  const meals = [
    { name: "Breakfast", cost: 50 },
    { name: "Lunch", cost: 60 },
    { name: "High Tea", cost: 25 },
    { name: "Dinner", cost: 70 },
  ];

  const [selectedMeals, setSelectedMeals] = useState([]);
  const [numPeople, setNumPeople] = useState(0);

  const handleCheckboxChange = (mealName) => {
    setSelectedMeals((prev) =>
      prev.includes(mealName)
        ? prev.filter((m) => m !== mealName)
        : [...prev, mealName]
    );
  };

  const totalCost = meals
    .filter((meal) => selectedMeals.includes(meal.name))
    .reduce((sum, meal) => sum + meal.cost * numPeople, 0);

  return (
    <div className="section">
      <h2 className="section-title">Meals Selection</h2>
      <div className="meals-section">
        <label>
          <strong>Number of People:</strong>
          <input
            type="number"
            value={numPeople}
            onChange={(e) => setNumPeople(Number(e.target.value))}
            min="0"
          />
        </label>

        <div className="meals-options">
          {meals.map((meal, i) => (
            <div key={i} className="meal-item">
              <input
                type="checkbox"
                checked={selectedMeals.includes(meal.name)}
                onChange={() => handleCheckboxChange(meal.name)}
              />
              <label>{meal.name}</label>
              <p>${meal.cost}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="total">Total Cost: ${totalCost}</div>
    </div>
  );
}
