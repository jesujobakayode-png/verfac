import React from "react";

const HabitCard = ({ habit, toggleComplete }) => {
  return (
    <div className="bg-white shadow rounded-xl p-5 flex justify-between items-center">
      <div>
        <h3 className="font-semibold text-lg">{habit.name}</h3>
        <p className="text-sm text-gray-500">
          Status: {habit.completed ? "Completed" : "Pending"}
        </p>
      </div>

      <button
        onClick={toggleComplete}
        className={`px-4 py-2 rounded-lg text-white transition ${
          habit.completed ? "bg-green-600" : "bg-gray-400"
        }`}
      >
        {habit.completed ? "Done" : "Mark"}
      </button>
    </div>
  );
};

export default HabitCard;