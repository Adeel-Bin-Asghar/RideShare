// src/components/RideList.jsx
import React from "react";

const RideList = ({ rides, onBookRide, showBookButton = false }) => {
  return (
    <div className="mt-6">
      <h3 className="text-xl font-semibold mb-4 text-indigo-700">Available Rides</h3>
      {rides.length === 0 ? (
        <p className="text-gray-500">No rides found.</p>
      ) : (
        <ul className="space-y-4">
          {rides.map((ride) => (
            <li
              key={ride._id}
              className="bg-white rounded-xl shadow-md p-6 border border-gray-200 hover:shadow-lg transition"
            >
              <div className="flex justify-between items-center">
                <div className="text-gray-700 space-y-1">
                  <p>
                    <strong className="text-indigo-600">From:</strong> {ride.from}
                  </p>
                  <p>
                    <strong className="text-indigo-600">To:</strong> {ride.to}
                  </p>
                  <p>
                    <strong className="text-indigo-600">Date:</strong> {new Date(ride.date).toLocaleDateString()}
                  </p>
                  <p>
                    <strong className="text-indigo-600">Seats Available:</strong> {ride.seatsAvailable}
                  </p>
                </div>
                {showBookButton && (
                  <button
                    onClick={() => onBookRide(ride._id)}
                    className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-5 py-2 rounded-lg hover:from-indigo-600 hover:to-purple-600 transition"
                  >
                    Book Ride
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );  
};

export default RideList;
