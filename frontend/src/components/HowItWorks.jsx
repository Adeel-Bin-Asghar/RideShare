import React from "react";
import { motion } from "framer-motion";

const steps = [
  { img: "car.svg", text: "Select Your Place" },
  { img: "stop-circle.svg", text: "Choose Your Destination" },
  { img: "calender.svg", text: "Select Date and Time" },
  { img: "smile-wink.svg", text: "Enjoy Your Ride" },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-cover bg-center py-24 text-white relative"
      style={{ backgroundImage: "url('/images/opacity41.png')" }}
    >
      <div className="text-center max-w-5xl mx-auto px-4">

        {/* Heading */}
        <h2 className="text-5xl font-bold mb-6 backdrop-blur-md ">
          HOW IT <span className="text-blue-500">WORKS</span>
        </h2>

        {/* New Paragraph */}
        <h3 className="text-lg font-bold text-gray-300 mb-14">
          Discover a better way to travel. Simple steps to connect with rides, save costs, 
          <br></br>and enjoy smoother journeys together.
        </h3>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
          {steps.map(({ img, text }, i) => (
            <motion.div
              key={i}
              className="flex flex-col items-center bg-white/10 backdrop-blur-md p-6 rounded-2xl hover:scale-105 transition-all duration-300"
              whileHover={{ scale: 1.08 }}
            >
              <div className="p-4 rounded-full mb-4">
                {/* Removed background color */}
                <img src={`/images/${img}`} alt={text} className="w-16 h-16" />
              </div>
              <p className="text-xl font-semibold">{text}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
