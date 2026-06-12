// backend/routes/bookingRoutes.js
const express = require('express');
const router = express.Router();
const { bookRide, getBookingsByPassenger } = require('../controllers/bookingController');
const protect = require('../middleware/authMiddleware');

router.post('/', protect, bookRide);
router.get('/passenger/:passengerId', protect, getBookingsByPassenger);

module.exports = router;
