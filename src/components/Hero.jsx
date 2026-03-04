import React from "react";
const Hero = () => {
  return (
    <section className="bg-green-200 py-16 px-6 text-center">
      <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
        Build Better Habits,
        <span className="text-green-600"> Every Day</span>
      </h2>

      <p className="mt-4 text-gray-600 max-w-xl mx-auto">
        Track your daily habits, stay consistent, and improve your lifestyle
        one day at a time.
      </p>

      <button className="mt-6 bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition">
        Get Started
      </button>
    </section>
  );
};

export default Hero;