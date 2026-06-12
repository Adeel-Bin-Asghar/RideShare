import React from "react";

export default function Buttons() {
  return (
    <div className="flex justify-end space-x-4 px-10 mt-4">
      <a href="/client/login.html">
        <button className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700">Log In</button>
      </a>
      <a href="/client/signup.html">
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Sign Up</button>
      </a>
    </div>
  );
}
