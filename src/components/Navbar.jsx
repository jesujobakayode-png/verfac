import React from "react";
import { Link } from "react-router";

const Navbar = () => {
  return (
    <nav className="bg-gray-100 shadow-md px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold text-green-600">
          MyGrowthLife
        </h1>

        {/* Links */}
        <ul className="hidden md:flex gap-6 text-gray-700 font-medium">
          <li><Link to="/" className="hover:text-green-600">Home</Link></li>
          <li><Link to="/habits" className="hover:text-green-600">Habits</Link></li>
          <li><Link to="/progress" className="hover:text-green-600">Progress</Link></li>
          <li><Link to="/profile" className="hover:text-green-600">Profile</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;