import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#0D263B] text-white px-10 md:px-24 py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* Logo and About */}
        <div>
          <h3 className="text-2xl font-bold mb-4">RideShare</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Making ride-sharing simple, affordable, and eco-friendly for everyone.
          </p>
          <div className="flex space-x-4 mt-6">
            <a href="#"><img src="/images/facebook.svg" alt="Facebook" className="w-9 hover:scale-110 transition" /></a>
            <a href="#"><img src="/images/twitter.svg" alt="Twitter" className="w-9 hover:scale-110 transition" /></a>
            <a href="#"><img src="/images/linkedin.svg" alt="LinkedIn" className="w-9 hover:scale-110 transition" /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#benefits" className="hover:text-white">Benefits</a></li>
            <li><a href="#faq" className="hover:text-white">FAQ</a></li>
            <li><a href="#services" className="hover:text-white">Services</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-xl font-bold mb-4">Support</h3>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#how-it-works" className="hover:text-white">How It Works</a></li>
            <li><a href="#customer-reviews" className="hover:text-white">Customer Reviews</a></li>
            <li><a href="#contact" className="hover:text-white">Contact Us</a></li>
            <li><a href="#" className="hover:text-white">Help Center</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-bold mb-4">Contact</h3>
          <p className="text-gray-400 mb-2 text-sm">Email: rideshare@gmail.com</p>
          <p className="text-gray-400 mb-2 text-sm">Phone: +92 123 456 7890</p>
          <p className="text-gray-400 text-sm">Location: Pakistan</p>
        </div>

      </div>

      <hr className="my-12 border-gray-700" />

      {/* Footer bottom */}
      <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
        <span>&copy; 2026 RideShare. All rights reserved.</span>
        <span>By Adeel Bin Asghar</span>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-white">Terms Of Use</a>
          <span>|</span>
          <a href="#" className="hover:text-white">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}
