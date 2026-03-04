import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HabitCard from "../components/HabitCard";

const Habits = () => {
  const [habits, setHabits] = useState([]);
  const [habitName, setHabitName] = useState("");

  // Load habits from localStorage
  useEffect(() => {
    const savedHabits = JSON.parse(localStorage.getItem("habits")) || [];
    setHabits(savedHabits);
  }, []);

  // Save habits to localStorage
  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  const addHabit = () => {
    if (!habitName.trim()) return;

    setHabits([
      ...habits,
      { id: Date.now(), name: habitName, completed: false }
    ]);
    setHabitName("");
  };

  const toggleComplete = (id) => {
    setHabits(
      habits.map((habit) =>
        habit.id === id
          ? { ...habit, completed: !habit.completed }
          : habit
      )
    );
  };

  return (
    <>
      <Navbar />

      <main className="px-6 py-40 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">Your Habits</h2>

        {/* Add Habit */}
        <div className="flex gap-3 mb-8 bg-green-200">
          <input
            type="text"
            placeholder="Enter new habit..."
            value={habitName}
            onChange={(e) => setHabitName(e.target.value)}
            className="flex-1 border rounded-lg px-4 py-2"
          />
          <button
            onClick={addHabit}
            className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700"
          >
            Add
          </button>
        </div>

        {/* Habit List */}
        <div className="space-y-4">
          {habits.length === 0 ? (
            <p className="text-gray-500 text-center">
              No habits added yet.
            </p>
          ) : (
            habits.map((habit) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                toggleComplete={() => toggleComplete(habit.id)}
              />
            ))
          )}
        </div>
      </main>

      <Footer />
    </>
  );
};

export default Habits;