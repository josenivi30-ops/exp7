import React, { useState } from "react";
import "./App.css";

export default function CalorieTracker() {
  const [name, setName] = useState("");
  const [goal, setGoal] = useState("");
  const [breakfast, setBreakfast] = useState("");
  const [lunch, setLunch] = useState("");
  const [dinner, setDinner] = useState("");
  const [snacks, setSnacks] = useState("");
  const [total, setTotal] = useState(null);
  const [remaining, setRemaining] = useState(null);

  const parsePositive = (val) => {
    // empty string -> NaN, so explicitly return NaN for validation
    const n = parseFloat(val);
    return Number.isFinite(n) ? n : NaN;
  };

  const handleCalculate = (e) => {
    e.preventDefault();

    // Validate name
    if (name.trim() === "") {
      alert("Please enter your name.");
      return;
    }

    // Parse numeric fields
    const g = parsePositive(goal);
    const b = parsePositive(breakfast);
    const l = parsePositive(lunch);
    const d = parsePositive(dinner);
    const s = parsePositive(snacks);

    // Validate presence and positivity
    const fields = [
      ["Daily Calorie Goal", g],
      ["Breakfast Calories", b],
      ["Lunch Calories", l],
      ["Dinner Calories", d],
      ["Snacks Calories", s],
    ];

    for (const [label, value] of fields) {
      if (Number.isNaN(value)) {
        alert(`${label} must be a positive number and not empty.`);
        return;
      }
      if (value < 0) {
        alert(`${label} cannot be negative.`);
        return;
      }
    }

    // Calculations
    const tot = b + l + d + s;
    const rem = g - tot;

    setTotal(tot);
    setRemaining(rem);
  };

  const remainingMessage = () => {
    if (remaining === null) return null;
    if (remaining < 0) {
      return (
        <div className="result warning">
          You exceeded your daily calorie goal! ({Math.abs(remaining)} kcal over)
        </div>
      );
    }
    return <div className="result success">You are within your daily goal!</div>;
  };

  return (
    <div className="container">
      <h1>Calorie Tracker</h1>

      <form onSubmit={handleCalculate} className="form">
        <label>
          Name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />
        </label>

        <label>
          Daily Calorie Goal
          <input
            type="number"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="e.g. 2000"
            min="0"
            step="any"
          />
        </label>

        <label>
          Breakfast Calories
          <input
            type="number"
            value={breakfast}
            onChange={(e) => setBreakfast(e.target.value)}
            placeholder="e.g. 400"
            min="0"
            step="any"
          />
        </label>

        <label>
          Lunch Calories
          <input
            type="number"
            value={lunch}
            onChange={(e) => setLunch(e.target.value)}
            placeholder="e.g. 600"
            min="0"
            step="any"
          />
        </label>

        <label>
          Dinner Calories
          <input
            type="number"
            value={dinner}
            onChange={(e) => setDinner(e.target.value)}
            placeholder="e.g. 700"
            min="0"
            step="any"
          />
        </label>

        <label>
          Snacks Calories
          <input
            type="number"
            value={snacks}
            onChange={(e) => setSnacks(e.target.value)}
            placeholder="e.g. 200"
            min="0"
            step="any"
          />
        </label>

        <button type="submit" className="btn">Calculate Calories</button>
      </form>

      <div className="output">
        {total !== null && (
          <>
            <p><strong>Name:</strong> {name}</p>
            <p><strong>Daily Calorie Goal:</strong> {parseFloat(goal)}</p>
            <p><strong>Total Calories Consumed:</strong> {total}</p>
            <p><strong>Remaining Calories:</strong> {remaining}</p>
            {remainingMessage()}
          </>
        )}
      </div>
    </div>
  );
}
