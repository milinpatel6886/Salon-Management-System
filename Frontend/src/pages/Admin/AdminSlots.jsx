import React, { useState } from "react";
import { toast } from "react-toastify";
import api from "../../services/api";

const AdminSlots = () => {
  const [date, setDate] = useState("");
  const [openTime, setOpenTime] = useState("10:00");
  const [closeTime, setCloseTime] = useState("19:00");
  const [duration, setDuration] = useState(30);
  const [slots, setSlots] = useState([]);
  const [viewDate, setViewDate] = useState("");
  const [generating, setGenerating] = useState(false);

  const fetchSlots = async (d) => {
    if (!d) return;
    try {
      const { data } = await api.get(`/slots?date=${d}`);
      setSlots(data);
    } catch {
      toast.error("Could not load slots");
    }
  };

  const handleGenerate = async () => {
    if (!date) return toast.error("Select a date");
    setGenerating(true);
    try {
      const { data } = await api.post("/slots/generate", {
        date,
        openTime,
        closeTime,
        duration,
      });
      toast.success(data.message);
      setViewDate(date);
      fetchSlots(date);
    } catch (err) {
      toast.error(err.response?.data?.message || "Error generating slots");
    } finally {
      setGenerating(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/slots/${id}`);
      setSlots((prev) => prev.filter((s) => s._id !== id));
      toast.success("Slot deleted");
    } catch {
      toast.error("Could not delete slot");
    }
  };

  const today = new Date().toISOString().split("T")[0];
  const available = slots.filter((s) => !s.isBooked).length;
  const booked = slots.filter((s) => s.isBooked).length;

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1>Slot Management</h1>
          <p>Generate and manage appointment time slots</p>
        </div>
      </div>

      {/* Generate */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div
          style={{
            fontSize: "0.88rem",
            fontWeight: 500,
            color: "var(--cream)",
            marginBottom: 20,
            letterSpacing: "0.04em",
          }}
        >
          Generate Slots for a Day
        </div>
        <div className="slots-date-row">
          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              min={today}
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Open Time</label>
            <input
              type="time"
              value={openTime}
              onChange={(e) => setOpenTime(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Close Time</label>
            <input
              type="time"
              value={closeTime}
              onChange={(e) => setCloseTime(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Duration (min)</label>
            <select
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
            >
              {[15, 30, 45, 60, 90].map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </div>
          <button
            className="btn btn-primary"
            onClick={handleGenerate}
            disabled={generating}
          >
            {generating ? "Generating…" : "Generate Slots"}
          </button>
        </div>
      </div>

      {/* View */}
      <div className="card">
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: 14,
            marginBottom: 24,
          }}
        >
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>View slots for date</label>
            <input
              type="date"
              value={viewDate}
              onChange={(e) => {
                setViewDate(e.target.value);
                fetchSlots(e.target.value);
              }}
            />
          </div>
          <button
            className="btn btn-outline"
            onClick={() => fetchSlots(viewDate)}
          >
            Refresh
          </button>
        </div>

        {slots.length === 0 ? (
          <div className="empty-state" style={{ minHeight: 120 }}>
            <p>Select a date or generate slots above.</p>
          </div>
        ) : (
          <>
            <p
              style={{
                fontSize: "0.82rem",
                color: "var(--muted)",
                marginBottom: 20,
              }}
            >
              {available} available · {booked} booked · {slots.length} total
            </p>
            <div className="slots-display">
              {slots.map((slot) => (
                <div
                  key={slot._id}
                  className={`slot-chip ${slot.isBooked ? "booked" : "available"}`}
                >
                  {!slot.isBooked && (
                    <button
                      className="slot-chip-del"
                      onClick={() => handleDelete(slot._id)}
                      title="Delete"
                    >
                      ✕
                    </button>
                  )}
                  <span>{slot.startTime}</span>
                  <span style={{ fontSize: "0.72rem", opacity: 0.75 }}>
                    –{slot.endTime}
                  </span>
                  <span style={{ fontSize: "0.7rem" }}>
                    {slot.isBooked ? "Booked" : "Free"}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminSlots;
