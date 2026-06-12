// backend/routes/rideRoutes.js
const express = require('express');
const router = express.Router();
const {
  createRide,
  getRidesByDriver,
  getAvailableRides,
  updateRideStatus,
  getRidesByPassenger,
} = require('../controllers/rideController');
const protect = require('../middleware/authMiddleware');

router.post('/', protect, createRide);
router.get('/driver/:driverId', protect, getRidesByDriver);
router.get('/available', protect, getAvailableRides);
router.patch('/:rideId', protect, updateRideStatus);
router.get('/passenger/:passengerId', protect, getRidesByPassenger);


module.exports = router;
