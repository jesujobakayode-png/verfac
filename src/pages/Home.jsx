import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import TodaySummary from "../components/TodaySummary";
import MotivationCard from "../components/MotivationCard";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <TodaySummary />
      <MotivationCard />
      <Footer />
    </>
  );
};

export default Home;