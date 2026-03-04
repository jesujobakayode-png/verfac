import React from "react";
const TodaySummary = () => {
  return (
    <section className="px-6 py-12 bg-gray-900">
      <h3 className="text-2xl font-semibold text-white mb-6">
        Today’s Progress
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-gray-100 shadow rounded-xl p-6 text-center">
          <h4 className="text-gray-500">Total Habits</h4>
          <p className="text-3xl font-bold text-green-600">5</p>
        </div>

        <div className="bg-gray-100 shadow rounded-xl p-6 text-center">
          <h4 className="text-gray-500">Completed</h4>
          <p className="text-3xl font-bold text-green-600">3</p>
        </div>

        <div className="bg-gray-100 shadow rounded-xl p-6 text-center">
          <h4 className="text-gray-500">Remaining</h4>
          <p className="text-3xl font-bold text-red-500">2</p>
        </div>

      </div>
    </section>
  );
};

export default TodaySummary;