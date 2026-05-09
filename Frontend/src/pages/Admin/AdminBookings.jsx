import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import api from "../../services/api";

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("");
  const [processing, setProcessing] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, [filter, dateFilter]);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const params = [];
      if (filter !== "all") params.push(`status=${filter}`);
      if (dateFilter) params.push(`date=${dateFilter}`);
      const url =
        "/bookings/admin" + (params.length ? "?" + params.join("&") : "");
      const { data } = await api.get(url);
      setBookings(data);
    } finally {
      setLoading(false);
    }
  };

  const handleComplete = async (id) => {
    setProcessing(id);
    try {
      await api.put(`/bookings/complete/${id}`);
      toast.success("Marked as completed");
      fetchBookings();
    } catch {
      toast.error("Error");
    } finally {
      setProcessing(null);
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this booking?")) return;
    setProcessing(id);
    try {
      await api.put(`/bookings/cancel/${id}`);
      toast.success("Booking cancelled");
      fetchBookings();
    } catch {
      toast.error("Error");
    } finally {
      setProcessing(null);
    }
  };

  const handleInvoice = async (bookingId) => {
    try {
      await api.post("/invoices", { bookingId });
      toast.success("Invoice generated");
    } catch (err) {
      toast.error(err.response?.data?.message || "Error generating invoice");
    }
  };

  const FILTERS = ["all", "booked", "completed", "cancelled"];

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1>Bookings</h1>
          <p>View and manage all appointments</p>
        </div>
      </div>

      <div className="admin-filter-row">
        <div className="admin-filter-btns">
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`admin-filter-btn ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            style={{ padding: "8px 14px", fontSize: "0.85rem" }}
          />
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading bookings…</div>
      ) : bookings.length === 0 ? (
        <div className="empty-state">
          <h3>No bookings found</h3>
        </div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Client</th>
                <th>Service</th>
                <th>Date</th>
                <th>Time</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b._id}>
                  <td>
                    <div style={{ fontWeight: 500 }}>
                      {b.userId?.name || "—"}
                    </div>
                    <div style={{ fontSize: "0.78rem", color: "var(--muted)" }}>
                      {b.userId?.email}
                    </div>
                  </td>
                  <td>{b.serviceId?.name || "—"}</td>
                  <td>{b.date}</td>
                  <td>
                    {b.slotId?.startTime} – {b.slotId?.endTime}
                  </td>
                  <td style={{ color: "var(--gold)", fontWeight: 600 }}>
                    ₹{b.totalPrice}
                  </td>
                  <td>
                    <span className={`badge badge-${b.status}`}>
                      {b.status}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions">
                      {b.status === "booked" && (
                        <>
                          <button
                            className="btn btn-success btn-sm"
                            onClick={() => handleComplete(b._id)}
                            disabled={processing === b._id}
                          >
                            Complete
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleCancel(b._id)}
                            disabled={processing === b._id}
                          >
                            Cancel
                          </button>
                        </>
                      )}
                      {b.status === "completed" && (
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => handleInvoice(b._id)}
                        >
                          Invoice
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminBookings;
  