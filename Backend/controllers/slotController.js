const Slot = require('../models/Slot');

// Generate time slots helper
const generateTimeSlots = (date, openTime, closeTime, durationMins) => {
  const slots = [];
  const toMins = (t) => {
    const [h, m] = t.split(':').map(Number);
    return h * 60 + m;
  };
  const toTime = (m) => {
    const h = Math.floor(m / 60).toString().padStart(2, '0');
    const min = (m % 60).toString().padStart(2, '0');
    return `${h}:${min}`;
  };

  let current = toMins(openTime);
  const end = toMins(closeTime);

  while (current + durationMins <= end) {
    slots.push({ date, startTime: toTime(current), endTime: toTime(current + durationMins) });
    current += durationMins;
  }
  return slots;
};

// POST /api/slots/generate (admin) - generate slots for a date
const generateSlots = async (req, res) => {
  try {
    const { date, openTime = '10:00', closeTime = '19:00', duration = 30 } = req.body;
    if (!date) return res.status(400).json({ message: 'Date is required (YYYY-MM-DD)' });

    const slotData = generateTimeSlots(date, openTime, closeTime, duration);

    // Use insertMany with ordered:false to skip duplicates
    let inserted = 0;
    for (const s of slotData) {
      try {
        await Slot.create(s);
        inserted++;
      } catch {
        // Duplicate slot — skip
      }
    }
    res.status(201).json({ message: `${inserted} slots created for ${date}`, total: slotData.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/slots?date=YYYY-MM-DD - available slots
const getSlots = async (req, res) => {
  try {
    const { date } = req.query;
    const filter = { isBooked: false };
    if (date) filter.date = date;
    const slots = await Slot.find(filter).sort({ date: 1, startTime: 1 });
    res.json(slots);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/slots/:id (admin)
const deleteSlot = async (req, res) => {
  try {
    const slot = await Slot.findByIdAndDelete(req.params.id);
    if (!slot) return res.status(404).json({ message: 'Slot not found' });
    res.json({ message: 'Slot deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { generateSlots, getSlots, deleteSlot };
