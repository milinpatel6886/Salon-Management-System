const Invoice = require('../models/Invoice');
const Booking = require('../models/Booking');

// POST /api/invoices (admin)
const createInvoice = async (req, res) => {
  try {
    const { bookingId, notes } = req.body;
    if (!bookingId) return res.status(400).json({ message: 'bookingId is required' });

    const booking = await Booking.findById(bookingId).populate('serviceId');
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    const exists = await Invoice.findOne({ bookingId });
    if (exists) return res.status(400).json({ message: 'Invoice already exists for this booking' });

    const invoice = await Invoice.create({
      bookingId,
      userId: booking.userId,
      serviceId: booking.serviceId._id,
      totalAmount: booking.totalPrice,
      notes: notes || '',
    });

    const populated = await Invoice.findById(invoice._id)
      .populate('userId', 'name email phone')
      .populate('serviceId', 'name category price')
      .populate('bookingId', 'date status slotId');

    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/invoices (admin) - all invoices
const getAllInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find()
      .populate('userId', 'name email')
      .populate('serviceId', 'name price')
      .populate('bookingId', 'date status')
      .sort({ createdAt: -1 });
    res.json(invoices);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/invoices/:bookingId
const getInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findOne({ bookingId: req.params.bookingId })
      .populate('userId', 'name email phone')
      .populate('serviceId', 'name category price duration')
      .populate({
        path: 'bookingId',
        populate: { path: 'slotId', select: 'startTime endTime' },
      });
    if (!invoice) return res.status(404).json({ message: 'Invoice not found' });
    res.json(invoice);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/invoices/:id/pay (admin)
const markPaid = async (req, res) => {
  try {
    const invoice = await Invoice.findByIdAndUpdate(
      req.params.id,
      { paymentStatus: 'paid' },
      { new: true }
    );
    if (!invoice) return res.status(404).json({ message: 'Invoice not found' });
    res.json(invoice);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createInvoice, getAllInvoices, getInvoice, markPaid };
