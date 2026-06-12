import React from "react";
import { color, motion } from "framer-motion";

export default function Reviews() {
  const reviewsData = [
    {
      text: `"The carpooling service has changed my daily commute! Super easy to use."`,
      name: "Anas",
      role: "Designer",
      img: "/images/divavarta-1@2x.png",
    },
    {
      text: `"I save so much money and also meet amazing people during rides!"`,
      name: "Fatima",
      role: "Student",
      img: "/images/divavarta-1@2x.png",
    },
    {
      text: `"Very reliable platform, highly recommended for daily travelers."`,
      name: "Ahmed",
      role: "Engineer",
      img: "/images/divavarta-1@2x.png",
    },
  ];

  return (
    <section id="customer-reviews" className="text-center py-20 bg-white relative">
      
      {/* Heading with background image behind text */}
      <div className="relative flex justify-center items-center mb-20">
        <img
          src="/images/group-1000002632@2x.png"
          alt="Background Decoration"
          className="w-[400px] h-[150px] object-contain"
        />
        <h2 className="absolute text-5xl font-bold text-black">
          CUSTOMER <span className="text-blue-500">REVIEWS</span>
        </h2>
      </div>

      {/* Reviews Cards */}
      <div className="flex flex-wrap justify-center gap-8 px-4">
        {reviewsData.map((review, index) => (
          <motion.div
            key={index}
            className="bg-blue-100 rounded-2xl p-8 text-left shadow-md w-80 cursor-pointer"
            whileHover={{ scale: 1.05, rotate: "1deg" }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="mb-6 italic text-gray-700">{review.text}</p>
            <div className="flex items-center mt-4">
              <img
                src={review.img}
                alt={review.name}
                className="w-12 h-12 rounded-full mr-4 object-cover"
              />
              <div>
                <strong>{review.name}</strong><br />
                <span className="text-gray-500 text-sm">{review.role}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
}
