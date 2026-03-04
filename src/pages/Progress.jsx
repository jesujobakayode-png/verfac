import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProgressBar from "../components/ProgressBar";

const Progress = () => {
  const [habits, setHabits] = useState([]);

  useEffect(() => {
    const savedHabits = JSON.parse(localStorage.getItem("habits")) || [];
    setHabits(savedHabits);
  }, []);

  const total = habits.length;
  const completed = habits.filter(h => h.completed).length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <>
      <Navbar />

      <main className="px-6 py-10 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-8">Progress Overview</h2>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white shadow rounded-xl p-6 text-center">
            <p className="text-gray-500">Total Habits</p>
            <h3 className="text-3xl font-bold text-green-600">{total}</h3>
          </div>

          <div className="bg-white shadow rounded-xl p-6 text-center">
            <p className="text-gray-500">Completed</p>
            <h3 className="text-3xl font-bold text-green-600">{completed}</h3>
          </div>

          <div className="bg-white shadow rounded-xl p-6 text-center">
            <p className="text-gray-500">Completion</p>
            <h3 className="text-3xl font-bold text-green-600">{percent}%</h3>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-white shadow rounded-xl p-6 mb-10">
          <h4 className="font-semibold mb-4">Overall Progress</h4>
          <ProgressBar percent={percent} />
        </div>

        {/* Streaks */}
        <div>
          <h4 className="text-xl font-semibold mb-4">Habit Streaks</h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {habits.length === 0 ? (
              <p className="text-gray-500">No habits yet.</p>
            ) : (
              habits.map(habit => (
                <div
                  key={habit.id}
                  className="bg-white shadow rounded-xl p-5 flex justify-between"
                >
                  <span>{habit.name}</span>
                  <span
                    className={`font-semibold ${
                      habit.completed ? "text-green-600" : "text-gray-400"
                    }`}
                  >
                    {habit.completed ? "🔥 Active" : "⏸ Paused"}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default Progress;