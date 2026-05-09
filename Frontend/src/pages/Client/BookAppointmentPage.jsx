import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Calendar, Clock, User } from "lucide-react";
import * as serviceService from "../../services/serviceservice";
import * as slotService from "../../services/slotservice";
import * as bookingService from "../../services/bookingservice";
import { useAuth } from "../../context/AuthContext";

function BookAppointmentPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    date: "",
    serviceId: "",
    slotId: "",
    notes: "",
  });
  const [services, setServices] = useState([]);
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!user) {
      toast.warning("Please login to book an appointment");
      navigate("/login");
      return;
    }

    const fetchData = async () => {
      try {
        const servicesData = await serviceService.getServicesList();
        setServices(servicesData);

        const slotsData = await slotService.getSlotsList();
        setSlots(slotsData);
      } catch (error) {
        console.error("Error loading booking data:", error);
        toast.error("Failed to load booking data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user, navigate]);

  useEffect(() => {
    if (formData.date) {
      const fetchSlots = async () => {
        try {
          const slotsData = await slotService.getSlotsList();
          setSlots(slotsData);
        } catch (error) {
          console.error("Error loading slots:", error);
        }
      };
      fetchSlots();
    }
  }, [formData.date]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.serviceId || !formData.slotId || !formData.date) {
      toast.error("Please select a date, service and time slot");
      return;
    }

    setSubmitting(true);
    try {
      await bookingService.createBooking({
        date: formData.date,
        serviceId: formData.serviceId,
        slotId: formData.slotId,
        notes: formData.notes,
      });
      toast.success("Appointment booked successfully!");
      navigate("/my-bookings");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to book appointment",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center text-light">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark text-light py-20 px-4 md:px-0">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold mb-2">
            Book Your Appointment
          </h1>
          <p className="text-gray-400">
            Schedule your perfect salon experience
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-dark border border-primary/20 rounded-lg p-8"
        >
          <div className="mb-8 p-4 bg-primary/10 rounded-lg border border-primary/20">
            <div className="flex items-center gap-3">
              <User className="text-primary" size={20} />
              <div>
                <p className="text-sm text-gray-400">Booking for</p>
                <p className="text-light font-semibold">
                  {user?.name || "Guest"}
                </p>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-light mb-2">
              Select Date
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-dark border border-primary/30 rounded text-light focus:border-primary outline-none"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-light mb-2">
              Select Service
            </label>
            <select
              name="serviceId"
              value={formData.serviceId}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-dark border border-primary/30 rounded text-light focus:border-primary outline-none"
              required
            >
              <option value="">Choose a service...</option>
              {services.map((service) => (
                <option key={service._id} value={service._id}>
                  {service.name} - ${service.price} ({service.duration}min)
                </option>
              ))}
            </select>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-light mb-2">
              Select Time
            </label>
            <select
              name="slotId"
              value={formData.slotId}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-dark border border-primary/30 rounded text-light focus:border-primary outline-none"
              required
            >
              <option value="">Choose a time slot...</option>
              {slots.map((slot) => (
                <option key={slot._id} value={slot._id}>
                  {new Date(slot.date).toLocaleDateString()} - {slot.time}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-8">
            <label className="block text-sm font-semibold text-light mb-2">
              Notes (Optional)
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Any special requests or notes..."
              rows="4"
              className="w-full px-4 py-3 bg-dark border border-primary/30 rounded text-light focus:border-primary outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full px-6 py-3 bg-primary text-dark font-semibold rounded hover:bg-opacity-90 transition disabled:opacity-50"
          >
            {submitting ? "Booking..." : "Confirm Booking"}
          </button>
        </form>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="flex gap-4">
            <Calendar className="text-primary flex-shrink-0" size={24} />
            <div>
              <h3 className="font-semibold text-light mb-1">
                Easy Rescheduling
              </h3>
              <p className="text-gray-400 text-sm">
                Change your appointment up to 24 hours before
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <Clock className="text-primary flex-shrink-0" size={24} />
            <div>
              <h3 className="font-semibold text-light mb-1">Flexible Timing</h3>
              <p className="text-gray-400 text-sm">
                Choose from our available time slots
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookAppointmentPage;
