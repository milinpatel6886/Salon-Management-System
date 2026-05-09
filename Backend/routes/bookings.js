const express = require('express');
const router = express.Router();
const { createBooking, getMyBookings, getAllBookings, cancelBooking, completeBooking, getBookingsByDate } = require('../controllers/bookingController');
const { protect, adminOnly } = require('../middleware/auth');

router.post('/', protect, createBooking);
router.get('/my', protect, getMyBookings);
router.get('/date/:date', protect, adminOnly, getBookingsByDate);
router.get('/admin', protect, adminOnly, getAllBookings);
router.put('/cancel/:id', protect, cancelBooking);
router.put('/complete/:id', protect, adminOnly, completeBooking);

module.exports = router;
