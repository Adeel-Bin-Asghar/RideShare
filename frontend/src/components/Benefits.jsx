import React from "react";

const benefitData = [
  {
    img: "freepik--background--77212-1@2x.png",
    title: "Cost Saving",
    desc: "Save money by sharing your ride. Reduce travel expenses and enjoy affordable trips with companions.",
  },
  {
    img: "title-divider@2x.png",
    title: "Convenient Matching",
    desc: "Easily match with riders or drivers going your way through smart suggestions and preferences.",
  },
  {
    img: "cardrivingconceptillustration-1-1@2x.png",
    title: "Eco-Friendly",
    desc: "Help reduce carbon emissions by sharing rides and promoting a greener, cleaner environment.",
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="text-center py-20 bg-white relative">
      
      {/* Heading with background image behind text */}
      <div className="relative flex justify-center items-center mb-20">
        <img
          src="/images/group-1000002632@2x.png"
          alt="Background Decoration"
          className="w-[400px] h-[150px] object-contain"
        />
        <h2 className="absolute text-5xl font-bold text-black">BENEFITS</h2>
      </div>

      {/* Benefit Cards */}
      <div className="flex flex-wrap justify-center gap-12">
        {benefitData.map(({ img, title, desc }, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-md p-8 w-80 hover:scale-105 hover:shadow-2xl transition-all duration-500 cursor-pointer flex flex-col justify-between"
          >
            <img
              src={`/images/${img}`}
              alt={title}
              className="mb-6 w-full h-48 object-contain transition-transform duration-500 hover:rotate-6"
            />
            <h3 className="text-2xl font-bold mb-4">{title}</h3>
            <p className="text-gray-600 mb-8">{desc}</p>
            <div className="flex justify-center">
              <button className="flex items-center gap-2 border-2 border-blue-600 text-blue-600 font-semibold px-5 py-2 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300">
                Learn More
                <span>↗</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
