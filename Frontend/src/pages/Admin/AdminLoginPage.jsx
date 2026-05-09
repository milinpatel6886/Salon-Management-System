import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../../context/AuthContext.jsx";
import api from "../../services/api";
import {
  Settings,
  BarChart3,
  Wrench,
  ClipboardList,
  ArrowLeft,
} from "lucide-react";

const AdminLoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await api.post("/auth/login", form);

      if (data.role !== "admin") {
        toast.error("Only admins can access this panel");
        setLoading(false); // ✅ important fix
        return;
      }

      login(
        {
          _id: data._id,
          name: data.name,
          email: data.email,
          role: data.role,
        },
        data.token,
      );

      toast.success(`Welcome back, ${data.name}`);
      navigate("/admin");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page admin-login-page">
      {/* LEFT SIDE */}
      <div className="auth-left">
        <div className="auth-left-content">
          <div className="auth-left-mark">
            <Settings size={40} />
          </div>

          <div className="auth-left-studio">Glamour Studio</div>

          <h2>
            Admin <br />
            <em>Panel</em>
          </h2>

          <p className="auth-left-desc">
            Manage salon operations, services, bookings, and more from your
            secure admin dashboard.
          </p>

          <div className="auth-left-perks">
            {[
              {
                icon: <BarChart3 size={18} />,
                text: "View real-time dashboard analytics",
              },
              {
                icon: <Wrench size={18} />,
                text: "Manage services and availability",
              },
              {
                icon: <ClipboardList size={18} />,
                text: "Handle bookings and invoices",
              },
            ].map((p) => (
              <div key={p.text} className="auth-perk">
                <div className="auth-perk-icon">{p.icon}</div>
                <span>{p.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="auth-bg-num">A</div>
      </div>

      {/* RIGHT SIDE */}
      <div className="auth-right">
        <div className="auth-form-wrap">
          <h1 className="auth-form-title">Admin Sign In</h1>
          <p className="auth-form-sub">Enter your admin credentials</p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="admin@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary auth-submit"
              disabled={loading}
            >
              {loading ? "Signing In…" : "Access Admin Panel →"}
            </button>
          </form>

          <div className="auth-switch">
            Not an admin? <Link to="/login">Go to client login</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;
