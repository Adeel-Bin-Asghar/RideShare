import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import RideList from "../components/RideList";
import { getAvailableRides, bookRide, getPassengerRides } from "../services/rideService";

const PassengerDashboard = () => {
  const navigate = useNavigate();
  const [availableRides, setAvailableRides] = useState([]);
  const [myBookings, setMyBookings] = useState([]);
  const [search, setSearch] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user || user.role !== "passenger") {
      navigate("/login");
    } else {
      fetchRides();
      fetchMyBookings();
    }
  }, []);

  const fetchRides = async () => {
    try {
      const rides = await getAvailableRides(user.token); // pass token
      setAvailableRides(rides);
    } catch (err) {
      console.error("Error fetching rides:", err);
    }
  };

  const fetchMyBookings = async () => {
    try {
      const bookings = await getPassengerRides(user.userId, user.token); // pass token
      setMyBookings(bookings);
    } catch (err) {
      console.error("Error fetching bookings:", err);
    }
  };

  const handleBookRide = async (rideId) => {
    try {
      await bookRide(rideId, user.userId, user.token); // pass token
      alert("Ride booked successfully!");
      fetchMyBookings();
    } catch (err) {
      console.error("Booking failed:", err);
      alert("Booking failed. Try again.");
    }
  };

  const filteredRides = availableRides.filter((ride) =>
    ride.from.toLowerCase().includes(search.toLowerCase()) ||
    ride.to.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 p-6">
      <h1 className="text-4xl font-bold text-center text-indigo-500 mb-6">Passenger Dashboard</h1>
  
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search by location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
        />
      </div>
  
      <h2 className="text-2xl font-semibold mb-4 text-purple-600">Available Rides</h2>
      <RideList
        rides={filteredRides}
        onBookRide={handleBookRide}
        showBookButton={true}
      />
  
      <h2 className="text-2xl font-semibold mt-10 mb-4 text-purple-600">My Bookings</h2>
      <RideList rides={myBookings} isBooked />
    </div>
  );  
};

export default PassengerDashboard;
