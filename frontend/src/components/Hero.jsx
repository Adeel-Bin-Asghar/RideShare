import React from "react";

export default function Hero() {
  return (
    <header className="relative bg-cover bg-center h-screen text-white" style={{ backgroundImage: "url('/images/opacity31.jpg')" }}>
      <div className="absolute inset-0 bg-[#0D263B] opacity-70"></div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-8 text-center">
        <h1 className="text-6xl md:text-8xl font-bold">CAR<span className="text-blue-500">POOLING</span></h1>
        <p className="text-xl md:text-3xl font-semibold mt-2">Ride Sharing Made Simple</p>
        <p className="mt-4 max-w-2xl text-base md:text-lg">
          Effortless connections, shared journeys, and a smarter way to travel. Join the community that makes every ride better for you and the planet!
        </p>
        <form className="flex flex-col md:flex-row gap-3 mt-8">
          <input type="text" placeholder="From" className="px-4 py-2 rounded text-black" />
          <input type="text" placeholder="Destination" className="px-4 py-2 rounded text-black" />
          <input type="date" className="px-4 py-2 rounded text-black" />
          <button type="submit" className="bg-orange-500 text-white px-6 py-2 rounded font-semibold hover:bg-orange-600">
            Submit
          </button>
        </form>
      </div>
    </header>
  );
}
