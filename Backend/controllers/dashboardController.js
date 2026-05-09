const Booking = require('../models/Booking');
const Service = require('../models/Service');
const User = require('../models/User');
const Invoice = require('../models/Invoice');

// GET /api/dashboard (admin)
const getDashboard = async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];

    const [totalBookings, todayBookings, totalRevenue, totalClients, popularServices] =
      await Promise.all([
        Booking.countDocuments({ status: { $ne: 'cancelled' } }),
        Booking.countDocuments({ date: today, status: { $ne: 'cancelled' } }),
        Invoice.aggregate([
          { $match: { paymentStatus: 'paid' } },
          { $group: { _id: null, total: { $sum: '$totalAmount' } } },
        ]),
        User.countDocuments({ role: 'client' }),
        Booking.aggregate([
          { $match: { status: { $ne: 'cancelled' } } },
          { $group: { _id: '$serviceId', count: { $sum: 1 } } },
          { $sort: { count: -1 } },
          { $limit: 5 },
          { $lookup: { from: 'services', localField: '_id', foreignField: '_id', as: 'service' } },
          { $unwind: '$service' },
          { $project: { name: '$service.name', count: 1, category: '$service.category' } },
        ]),
      ]);

    const recentBookings = await Booking.find()
      .populate('userId', 'name email')
      .populate('serviceId', 'name price')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      totalBookings,
      todayBookings,
      totalRevenue: totalRevenue[0]?.total || 0,
      totalClients,
      popularServices,
      recentBookings,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getDashboard };
