import React from "react";

export default function Navbar() {
  return (
    <nav className="w-full absolute top-0 z-50 bg-transparent text-white px-8 py-4 flex justify-between items-center">
      {/* Left Side - Logo */}
      <div className="flex-shrink-0">
        <span className="text-xl font-bold tracking-tight text-white">
    RideShare
  </span>
      </div>

      {/* Center - Menu */}
      <ul className="flex space-x-10 font-semibold">
        <li><a href="#home" className="hover:text-blue-400">Home</a></li>
        <li><a href="#about" className="hover:text-blue-400">About</a></li>
        <li><a href="#features" className="hover:text-blue-400">Features</a></li>
        <li><a href="#how-it-works" className="hover:text-blue-400">How It Works</a></li>
        <li><a href="#faq" className="hover:text-blue-400">FAQs</a></li>
      </ul>

      {/* Right Side - Button */}
      <div className="flex-shrink-0">
        <a href="/signup" className="bg-blue-500 px-5 py-2 rounded hover:bg-blue-700 font-semibold">
          Sign Up
        </a>
      </div>
    </nav>
  );
}
