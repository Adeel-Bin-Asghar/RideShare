// src/pages/RideForm.jsx
import { useState } from "react";

const RideForm = ({ onRidePost }) => {
  const [ride, setRide] = useState({
    from: "",
    to: "",
    date: "",
    time: "",
    seatsAvailable: "",
    price: "",
  });

  const handleChange = (e) => {
    setRide({ ...ride, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onRidePost(ride);
    setRide({ from: "", to: "", date: "", time: "", seatsAvailable: "", price: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md w-full max-w-xl mx-auto my-6">
      <h2 className="text-2xl font-bold mb-4 text-center">Post a Ride</h2>
      <div className="grid grid-cols-2 gap-4">
        <input type="text" name="from" placeholder="From" value={ride.from} onChange={handleChange} required className="input" />
        <input type="text" name="to" placeholder="To" value={ride.to} onChange={handleChange} required className="input" />
        <input type="date" name="date" value={ride.date} onChange={handleChange} required className="input" />
        <input type="time" name="time" value={ride.time} onChange={handleChange} required className="input" />
        <input type="number" name="seatsAvailable" placeholder="Seats Available" value={ride.seatsAvailable} onChange={handleChange} required className="input" />
        <input type="number" name="price" placeholder="Price" value={ride.price} onChange={handleChange} required className="input" />
      </div>
      <button type="submit" className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Post Ride</button>
    </form>
  );
};

export default RideForm;
