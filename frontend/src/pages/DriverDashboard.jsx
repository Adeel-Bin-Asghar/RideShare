import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { postRide, getRidesByDriver, updateRideStatus } from "../services/rideService";
import { getCurrentUser } from "../services/authService";

const DriverDashboard = () => {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [ride, setRide] = useState({
    from: "",
    to: "",
    date: "",
    time: "",
    seatsAvailable: 1,
  });
  const [rides, setRides] = useState([]);

  useEffect(() => {
    if (!user || user.role !== "driver") {
      navigate("/login");
    } else {
      fetchRides();
    }
  }, []);

  const fetchRides = async () => {
    try {
      const data = await getRidesByDriver(user.userId, user.token); // 🔥 use user.userId instead of user.id
      setRides(data);
    } catch (error) {
      console.error("Failed to load rides:", error);
    }
  };

  const handlePostRide = async (e) => {
    e.preventDefault();
    try {
      await postRide({ ...ride, driverId: user.userId }, user.token); // 🔥 use user.userId
      setRide({ from: "", to: "", date: "", time: "", seatsAvailable: 1 });
      fetchRides(); // Refresh list
    } catch (err) {
      alert("Failed to post ride");
    }
  };

  const handleStatusUpdate = async (rideId, newStatus) => {
    await updateRideStatus(rideId, newStatus, user.token);
    fetchRides();
  };

  return (
    <div className="p-6 space-y-6 bg-gradient-to-br from-purple-50 to-blue-100 min-h-screen">
      <h1 className="text-4xl font-bold text-center text-indigo-500">Driver Dashboard</h1>
  
      <form onSubmit={handlePostRide} className="space-y-4 bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-semibold text-purple-500">Post a Ride</h2>
        <input type="text" placeholder="From" value={ride.from} onChange={(e) => setRide({ ...ride, from: e.target.value })} className="input w-full p-3 border border-gray-300 rounded-lg" required />
        <input type="text" placeholder="To" value={ride.to} onChange={(e) => setRide({ ...ride, to: e.target.value })} className="input w-full p-3 border border-gray-300 rounded-lg" required />
        <input type="date" value={ride.date} onChange={(e) => setRide({ ...ride, date: e.target.value })} className="input w-full p-3 border border-gray-300 rounded-lg" required />
        <input type="time" value={ride.time} onChange={(e) => setRide({ ...ride, time: e.target.value })} className="input w-full p-3 border border-gray-300 rounded-lg" required />
        <input type="number" min="1" value={ride.seatsAvailable} onChange={(e) => setRide({ ...ride, seatsAvailable: e.target.value })} className="input w-full p-3 border border-gray-300 rounded-lg" required />
        <button type="submit" className="bg-indigo-500 text-white px-6 py-3 rounded-lg hover:bg-indigo-600 transition">Post Ride</button>
      </form>
  
      <div>
        <h2 className="text-2xl font-semibold text-purple-500">My Rides</h2>
        {rides.length === 0 ? (
          <p className="text-gray-500">No rides posted yet.</p>
        ) : (
          <ul className="space-y-4 mt-4">
            {rides.map((r) => (
              <li key={r._id} className="bg-white p-4 rounded-xl shadow border border-gray-200">
                <p className="text-indigo-700 font-medium">{r.from} ➜ {r.to}</p>
                <p>{r.date} at {r.time}</p>
                <p>Seats: {r.seatsAvailable}</p>
                <p>Status: <span className={r.status === 'active' ? 'text-green-600' : 'text-red-600'}>{r.status}</span></p>
                <button
                  onClick={() => handleStatusUpdate(r._id, r.status === "active" ? "cancelled" : "active")}
                  className="mt-3 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
                >
                  {r.status === "active" ? "Cancel Ride" : "Reactivate Ride"}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default DriverDashboard;
