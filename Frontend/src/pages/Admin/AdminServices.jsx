import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import api from "../../services/api";

const CATS = ["Hair", "Skin", "Makeup", "Nails", "Massage", "Other"];
const EMPTY = {
  name: "",
  category: "Hair",
  price: "",
  duration: "",
  description: "",
  image: null,
};

const AdminServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const { data } = await api.get("/services");
      setServices(data);
    } finally {
      setLoading(false);
    }
  };

  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY);
    setShowModal(true);
  };
  const openEdit = (s) => {
    setEditing(s._id);
    setForm({
      name: s.name,
      category: s.category,
      price: s.price,
      duration: s.duration,
      description: s.description,
      image: null,
    });
    setShowModal(true);
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm((f) => ({ ...f, [name]: files ? files[0] : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => {
        if (v !== null && v !== "") fd.append(k, v);
      });
      const opts = { headers: { "Content-Type": "multipart/form-data" } };
      if (editing) {
        await api.put(`/services/${editing}`, fd, opts);
        toast.success("Service updated");
      } else {
        await api.post("/services", fd, opts);
        toast.success("Service added");
      }
      setShowModal(false);
      fetchServices();
    } catch (err) {
      toast.error(err.response?.data?.message || "Error saving");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Remove this service?")) return;
    try {
      await api.delete(`/services/${id}`);
      toast.success("Removed");
      fetchServices();
    } catch {
      toast.error("Could not remove");
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1>Services</h1>
          <p>Manage your salon services</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>
          + Add Service
        </button>
      </div>

      {loading ? (
        <div className="loading">Loading…</div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Service</th>
                <th>Category</th>
                <th>Price</th>
                <th>Duration</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {services.map((s) => (
                <tr key={s._id}>
                  <td>
                    <div className="service-name-cell">
                      {s.image && (
                        <img
                          src={s.image}
                          alt={s.name}
                          className="service-thumb"
                        />
                      )}
                      <span>{s.name}</span>
                    </div>
                  </td>
                  <td>
                    <span
                      className="badge"
                      style={{
                        background: "rgba(201,169,110,0.12)",
                        color: "var(--gold)",
                      }}
                    >
                      {s.category}
                    </span>
                  </td>
                  <td>₹{s.price}</td>
                  <td>{s.duration} min</td>
                  <td>
                    <div className="table-actions">
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => openEdit(s)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(s._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {services.length === 0 && (
                <tr>
                  <td colSpan={5} className="empty-row">
                    No services yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editing ? "Edit Service" : "Add Service"}</h3>
              <button
                className="modal-close"
                onClick={() => setShowModal(false)}
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                >
                  {CATS.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Price (₹)</label>
                <input
                  name="price"
                  type="number"
                  value={form.price}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Duration (min)</label>
                <input
                  name="duration"
                  type="number"
                  value={form.duration}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  rows={3}
                  value={form.description}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Image</label>
                <input
                  name="image"
                  type="file"
                  accept="image/*"
                  onChange={handleChange}
                />
              </div>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={saving}
              >
                {saving ? "Saving…" : "Save Service"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminServices;
