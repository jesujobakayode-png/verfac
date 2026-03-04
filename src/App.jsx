import React from "react";

import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Habits from "./pages/Habits";
import Progress from "./pages/Progress";
import Profile from "./pages/Profile";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/habits" element={<Habits />} />
      <Route path="/progress" element={<Progress />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
}

export default App;