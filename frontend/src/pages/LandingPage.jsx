import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Buttons from "../components/Buttons";
import Benefits from "../components/Benefits";
import HowItWorks from "../components/HowItWorks";
import Reviews from "../components/Reviews";
import Footer from "../components/Footer";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <Hero />
      {/* <Buttons /> */}
      <Benefits />
      <HowItWorks />
      <Reviews />
      <Footer />
    </>
  );
}
