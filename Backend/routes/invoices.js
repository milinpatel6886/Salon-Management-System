const express = require('express');
const router = express.Router();
const { createInvoice, getAllInvoices, getInvoice, markPaid } = require('../controllers/invoiceController');
const { protect, adminOnly } = require('../middleware/auth');

router.post('/', protect, adminOnly, createInvoice);
router.get('/', protect, adminOnly, getAllInvoices);
router.get('/:bookingId', protect, getInvoice);
router.put('/:id/pay', protect, adminOnly, markPaid);

module.exports = router;
