const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { createBooking, updateBookingStatus, getMyBookings } = require('../controllers/bookingsController');

router.post('/', protect, createBooking);
router.put('/:id/status', protect, updateBookingStatus);
router.get('/me', protect, getMyBookings);

module.exports = router;
