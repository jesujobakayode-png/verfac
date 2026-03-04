import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Profile = () => {
  const resetHabits = () => {
    if (confirm("Are you sure you want to reset all habits?")) {
      localStorage.removeItem("habits");
      location.reload();
    }
  };

  return (
    <>
      <Navbar />

      <main className="px-6 py-10 max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-8">Profile & Settings</h2>

        {/* User Card */}
        <div className="bg-white shadow rounded-xl p-6 mb-8">
          <h3 className="text-xl font-semibold mb-2">User Profile</h3>
          <p className="text-gray-600">Name: Guest User</p>
          <p className="text-gray-600">Daily Habit Tracker</p>
        </div>

        {/* Settings */}
        <div className="bg-white shadow rounded-xl p-6">
          <h3 className="text-xl font-semibold mb-4">Settings</h3>

          <button
            onClick={resetHabits}
            className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition"
          >
            Reset All Habits
          </button>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default Profile;