const express = require('express');
const router = express.Router();
const { generateSlots, getSlots, deleteSlot } = require('../controllers/slotController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', getSlots);
router.post('/generate', protect, adminOnly, generateSlots);
router.delete('/:id', protect, adminOnly, deleteSlot);

module.exports = router;
