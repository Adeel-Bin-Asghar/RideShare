const Booking = require('../models/Booking');
const Ride = require('../models/Ride');

exports.bookRide = async (req, res) => {
  try {
    const { rideId, passengerId } = req.body;

    const ride = await Ride.findById(rideId);
    if (!ride || ride.seatsAvailable <= 0) {
      return res.status(400).json({ msg: 'No seats available' });
    }

    // Prevent double booking
    if (ride.passengers.includes(passengerId)) {
      return res.status(400).json({ msg: 'You have already booked this ride.' });
    }

    ride.passengers.push(passengerId);
    ride.seatsAvailable -= 1;
    await ride.save();

    // Optional: Also create a Booking entry
    const booking = new Booking({ ride: rideId, passenger: passengerId });
    await booking.save();

    res.status(201).json(ride);
  } catch (err) {
    res.status(500).json({ msg: 'Booking ride failed', error: err.message });
  }
};

exports.getBookingsByPassenger = async (req, res) => {
  try {
    const { passengerId } = req.params;

    const bookings = await Booking.find({ passenger: passengerId }).populate('ride');
    const rides = bookings.map((booking) => booking.ride);

    res.status(200).json(rides);
  } catch (err) {
    res.status(500).json({ msg: 'Fetching bookings failed', error: err.message });
  }
};
