const express = require('express');
const router = express.Router();
const { createBooking,  getBookings, getAllBookings, getBookingById, cancelBooking } = require('../controllers/bookingController');
const { protect, isAdmin } = require('../middleware/auth');

// create booking (protected)
router.post('/', protect, createBooking);
router.get('/', protect, getBookings);
router.get('/all', protect, isAdmin, getAllBookings);
router.get('/:id', protect, getBookingById);
router.put('/cancel/:id', protect, cancelBooking);

module.exports = router;