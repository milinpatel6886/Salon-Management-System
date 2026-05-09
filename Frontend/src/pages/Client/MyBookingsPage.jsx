import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Clock, MapPin, User, Trash2, Edit } from "lucide-react";
import * as bookingService from "../../services/bookingservice";
import { useAuth } from "../../context/AuthContext";

function MyBookingsPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [canceling, setCanceling] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    fetchBookings();
  }, [user, navigate]);

  const fetchBookings = async () => {
    try {
      const data = await bookingService.getMyBookings();
      setBookings(data);
    } catch (error) {
      toast.error("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      setCanceling(bookingId);
      try {
        await bookingService.cancelBooking(bookingId);
        toast.success("Booking cancelled successfully");
        setBookings(bookings.filter((b) => b._id !== bookingId));
      } catch (error) {
        toast.error("Failed to cancel booking");
      } finally {
        setCanceling(null);
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center text-light">
        Loading...
      </div>
    );
  }

  const upcomingBookings = bookings.filter(
    (b) => new Date(b.slotId?.date) > new Date(),
  );
  const pastBookings = bookings.filter(
    (b) => new Date(b.slotId?.date) <= new Date(),
  );

  return (
    <div className="min-h-screen bg-dark text-light py-20 px-4 md:px-0">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-serif font-bold mb-2">My Bookings</h1>
          <p className="text-gray-400">Manage your appointments</p>
        </div>

        {bookings.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400 mb-4">
              You haven't booked any appointments yet
            </p>
            <button
              onClick={() => navigate("/book-appointment")}
              className="text-primary font-semibold hover:underline"
            >
              Book your first appointment →
            </button>
          </div>
        ) : (
          <>
            {upcomingBookings.length > 0 && (
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-light mb-6">
                  Upcoming Appointments
                </h2>
                <div className="space-y-4">
                  {upcomingBookings.map((booking) => (
                    <div
                      key={booking._id}
                      className="bg-dark border border-primary/20 rounded-lg p-6 hover:border-primary/50 transition"
                    >
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h3 className="text-xl font-semibold text-light mb-4">
                            {booking.serviceId?.name}
                          </h3>
                          <div className="space-y-2 text-gray-400">
                            <div className="flex items-center gap-2">
                              <Clock size={16} className="text-primary" />
                              <span>
                                {new Date(
                                  booking.slotId?.date,
                                ).toLocaleDateString()}{" "}
                                at {booking.slotId?.time}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock size={16} className="text-primary" />
                              <span>{booking.serviceId?.duration} minutes</span>
                            </div>
                            {booking.notes && (
                              <div className="flex items-start gap-2 mt-3">
                                <span className="text-xs text-gray-500 mt-1">
                                  Note:
                                </span>
                                <span className="text-sm">{booking.notes}</span>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex flex-col justify-between">
                          <div className="text-right mb-4">
                            <span className="inline-block px-3 py-1 bg-green/20 border border-green text-green rounded text-sm font-semibold">
                              {booking.status || "Confirmed"}
                            </span>
                          </div>
                          <div className="flex gap-3">
                            <button
                              onClick={() =>
                                navigate(
                                  `/book-appointment?edit=${booking._id}`,
                                )
                              }
                              className="flex-1 px-4 py-2 border border-primary/30 text-primary rounded hover:bg-primary/10 transition font-semibold text-sm flex items-center justify-center gap-2"
                            >
                              <Edit size={16} /> Reschedule
                            </button>
                            <button
                              onClick={() => handleCancel(booking._id)}
                              disabled={canceling === booking._id}
                              className="flex-1 px-4 py-2 border border-red-500/30 text-red-500 rounded hover:bg-red-500/10 transition font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-50"
                            >
                              <Trash2 size={16} /> Cancel
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {pastBookings.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-light mb-6">
                  Past Appointments
                </h2>
                <div className="space-y-3">
                  {pastBookings.map((booking) => (
                    <div
                      key={booking._id}
                      className="bg-dark border border-gray-700 rounded-lg p-4 opacity-75"
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-light font-semibold">
                            {booking.serviceId?.name}
                          </p>
                          <p className="text-gray-500 text-sm">
                            {new Date(
                              booking.slotId?.date,
                            ).toLocaleDateString()}{" "}
                            at {booking.slotId?.time}
                          </p>
                        </div>
                        <button className="text-primary font-semibold hover:underline text-sm">
                          Book Again
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default MyBookingsPage;
