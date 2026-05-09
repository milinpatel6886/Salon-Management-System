import React, { useEffect, useState } from "react";
import { Calendar, DollarSign, Users, TrendingUp } from "lucide-react";
import { toast } from "react-toastify";
import * as bookingService from "../../services/bookingservice";
import * as invoiceService from "../../services/invoiceservice";
import * as serviceService from "../../services/serviceservice";

function AdminDashboard() {
  const [stats, setStats] = useState({
    totalBookings: 0,
    totalRevenue: 0,
    totalServices: 0,
    todayBookings: 0,
    totalClients: 0,
    recentBookings: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [bookings, invoices, services] = await Promise.all([
          bookingService.getAllBookings(),
          invoiceService.getAllInvoices(),
          serviceService.getServicesList(),
        ]);

        const today = new Date().toDateString();
        const todayBookings = bookings.filter(
          (b) => new Date(b.slotId?.date).toDateString() === today,
        ).length;

        const totalRevenue = invoices.reduce(
          (sum, inv) => sum + (inv.amount || 0),
          0,
        );
        const uniqueClients = new Set(bookings.map((b) => b.userId?._id)).size;

        setStats({
          totalBookings: bookings.length,
          totalRevenue,
          totalServices: services.length,
          todayBookings,
          totalClients: uniqueClients,
          recentBookings: bookings.slice(-8).reverse(),
        });
      } catch (error) {
        console.error("Failed to fetch stats:", error);
        toast.error("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      label: "Total Bookings",
      value: stats.totalBookings,
      icon: Calendar,
      color: "text-blue-400",
    },
    {
      label: "Total Revenue",
      value: `$${stats.totalRevenue.toFixed(2)}`,
      icon: DollarSign,
      color: "text-green-400",
    },
    {
      label: "Total Clients",
      value: stats.totalClients,
      icon: Users,
      color: "text-purple-400",
    },
    {
      label: "Today's Bookings",
      value: stats.todayBookings,
      icon: TrendingUp,
      color: "text-primary",
    },
  ];

  if (loading) {
    return (
      <div className="text-center py-12 text-gray-400">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-serif font-bold text-light">Dashboard</h1>
        <p className="text-gray-400 mt-2">
          Welcome back. Here's your salon overview.
        </p>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className="bg-dark border border-primary/20 rounded-lg p-6 hover:border-primary/50 transition"
            >
              <div className="flex items-start justify-between mb-4">
                <Icon className={stat.color} size={28} />
              </div>
              <p className="text-gray-400 text-sm mb-2">{stat.label}</p>
              <p className="text-3xl font-bold text-light">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Recent Bookings Table */}
      <div className="bg-dark border border-primary/20 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-light mb-6">Recent Bookings</h2>
        {stats.recentBookings.length === 0 ? (
          <p className="text-gray-400 text-center py-8">No bookings yet</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-primary/20">
                  <th className="text-left py-3 px-4 font-semibold text-gray-400">
                    Client
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-400">
                    Service
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-400">
                    Date
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-400">
                    Time
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-400">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {stats.recentBookings.map((booking) => (
                  <tr
                    key={booking._id}
                    className="border-b border-primary/10 hover:bg-primary/5 transition"
                  >
                    <td className="py-3 px-4 text-light font-medium">
                      {booking.userId?.name || "N/A"}
                    </td>
                    <td className="py-3 px-4 text-gray-300">
                      {booking.serviceId?.name || "N/A"}
                    </td>
                    <td className="py-3 px-4 text-gray-400">
                      {booking.slotId?.date
                        ? new Date(booking.slotId.date).toLocaleDateString()
                        : "N/A"}
                    </td>
                    <td className="py-3 px-4 text-gray-400">
                      {booking.slotId?.time || "N/A"}
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-block px-3 py-1 bg-green-500/20 text-green-400 rounded text-xs font-semibold">
                        {booking.status || "Confirmed"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-lg p-6">
          <p className="text-gray-400 text-sm mb-2">Services Available</p>
          <p className="text-3xl font-bold text-primary">
            {stats.totalServices}
          </p>
        </div>
        <div className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border border-blue-500/20 rounded-lg p-6">
          <p className="text-gray-400 text-sm mb-2">
            Average Revenue per Booking
          </p>
          <p className="text-3xl font-bold text-blue-400">
            $
            {stats.totalBookings > 0
              ? (stats.totalRevenue / stats.totalBookings).toFixed(2)
              : "0.00"}
          </p>
        </div>
        <div className="bg-gradient-to-br from-purple-500/10 to-purple-500/5 border border-purple-500/20 rounded-lg p-6">
          <p className="text-gray-400 text-sm mb-2">Booking Conversion Rate</p>
          <p className="text-3xl font-bold text-purple-400">
            {stats.totalClients > 0
              ? ((stats.totalBookings / stats.totalClients) * 100).toFixed(1)
              : "0"}
            %
          </p>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
