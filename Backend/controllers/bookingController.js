const Booking = require('../models/Booking');
const Slot = require('../models/Slot');
const Service = require('../models/Service');

// POST /api/bookings
const createBooking = async (req, res) => {
  try {
    const { serviceId, slotId, date, notes } = req.body;
    if (!serviceId || !slotId || !date)
      return res.status(400).json({ message: 'serviceId, slotId and date are required' });

    // Check slot exists and is not booked
    const slot = await Slot.findById(slotId);
    if (!slot) return res.status(404).json({ message: 'Slot not found' });
    if (slot.isBooked) return res.status(400).json({ message: 'This slot is already booked' });

    // Check service exists
    const service = await Service.findById(serviceId);
    if (!service) return res.status(404).json({ message: 'Service not found' });

    // Double-booking safety check
    const existing = await Booking.findOne({ slotId, status: 'booked' });
    if (existing) return res.status(400).json({ message: 'Slot already booked' });

    // Create booking
    const booking = await Booking.create({
      userId: req.user._id,
      serviceId,
      slotId,
      date,
      totalPrice: service.price,
      notes: notes || '',
    });

    // Mark slot as booked
    slot.isBooked = true;
    slot.bookedBy = req.user._id;
    await slot.save();

    const populated = await Booking.findById(booking._id)
      .populate('serviceId', 'name category price duration')
      .populate('slotId', 'date startTime endTime');

    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/bookings/my - client's own bookings
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id })
      .populate('serviceId', 'name category price image')
      .populate('slotId', 'date startTime endTime')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/bookings/admin - all bookings (admin)
const getAllBookings = async (req, res) => {
  try {
    const { status, date } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (date) filter.date = date;

    const bookings = await Booking.find(filter)
      .populate('userId', 'name email phone')
      .populate('serviceId', 'name category price')
      .populate('slotId', 'startTime endTime')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/bookings/cancel/:id
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    // Client can only cancel own bookings; admin can cancel any
    if (req.user.role !== 'admin' && booking.userId.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Not authorized' });

    if (booking.status === 'cancelled')
      return res.status(400).json({ message: 'Booking already cancelled' });

    booking.status = 'cancelled';
    await booking.save();

    // Free up the slot
    await Slot.findByIdAndUpdate(booking.slotId, { isBooked: false, bookedBy: null });

    res.json({ message: 'Booking cancelled', booking });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/bookings/complete/:id (admin)
const completeBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: 'completed' },
      { new: true }
    );
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/bookings/date/:date (admin) - Get all bookings for a specific date
const getBookingsByDate = async (req, res) => {
  try {
    const { date } = req.params;
    
    // Validate date format
    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({ message: 'Invalid date format. Use YYYY-MM-DD' });
    }

    const bookings = await Booking.find({ date, status: { $ne: 'cancelled' } })
      .populate('userId', 'name email phone')
      .populate('serviceId', 'name category price duration')
      .populate('slotId', 'startTime endTime')
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createBooking, getMyBookings, getAllBookings, cancelBooking, completeBooking, getBookingsByDate };
