const Ride = require('../models/Ride');
const mongoose = require('mongoose');

exports.createRide = async (req, res) => {
  try {
    const { from, to, date, time, seatsAvailable } = req.body;

    if (!req.user || !req.user._id) {
      return res.status(401).json({ msg: 'Unauthorized: No user info found in request' });
    }

    const driver = req.user._id;
    console.log("Creating ride for driver:", driver);

    const ride = new Ride({
      from,
      to,
      date,
      time,
      seatsAvailable,
      driver,
    });

    await ride.save();

    res.status(201).json(ride);
  } catch (err) {
    console.error("Ride creation error:", err); // 👈 Detailed server-side log
    res.status(500).json({ msg: 'Posting ride failed', error: err.message });
  }
};


exports.getRidesByDriver = async (req, res) => {
  try {
    const { driverId } = req.params;
    console.log("Received driverId:", driverId);

    if (!mongoose.Types.ObjectId.isValid(driverId)) {
      return res.status(400).json({ msg: "Invalid driver ID" });
    }

    const rides = await Ride.find({ driver: new mongoose.Types.ObjectId(driverId) });
    res.status(200).json(rides);
  } catch (err) {
    console.error("getRidesByDriver error:", err);
    res.status(500).json({ msg: 'Fetching rides failed', error: err.message });
  }
};

exports.getAvailableRides = async (req, res) => {
  try {
    const rides = await Ride.find({ seatsAvailable: { $gt: 0 } }).populate('driver', 'name');
    res.status(200).json(rides);
  } catch (err) {
    res.status(500).json({ msg: 'Fetching available rides failed', error: err.message });
  }
};

exports.updateRideStatus = async (req, res) => {
  try {
    const { rideId } = req.params;
    const { status } = req.body;

    const ride = await Ride.findByIdAndUpdate(rideId, { status }, { new: true });
    res.status(200).json(ride);
  } catch (err) {
    res.status(500).json({ msg: 'Updating ride failed', error: err.message });
  }
};

exports.getRidesByPassenger = async (req, res) => {
  try {
    const rides = await Ride.find({ passengers: req.params.passengerId }).populate("driver", "name");
    res.json(rides);
  } catch (err) {
    console.error("Error fetching passenger rides:", err);
    res.status(500).json({ msg: "Failed to fetch passenger rides" });
  }
};

