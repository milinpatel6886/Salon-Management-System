import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import api from "../../services/api";

const AdminInvoices = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      const { data } = await api.get("/invoices");
      setInvoices(data);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkPaid = async (id) => {
    try {
      await api.put(`/invoices/${id}/pay`);
      toast.success("Marked as paid");
      fetchInvoices();
    } catch {
      toast.error("Error updating invoice");
    }
  };

  const totalRevenue = invoices
    .filter((i) => i.paymentStatus === "paid")
    .reduce((s, i) => s + i.totalAmount, 0);
  const pendingAmount = invoices
    .filter((i) => i.paymentStatus === "unpaid")
    .reduce((s, i) => s + i.totalAmount, 0);

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1>Invoices</h1>
          <p>Track payments and billing</p>
        </div>
      </div>

      <div className="invoice-summary-row">
        {[
          {
            label: "Total Collected",
            value: `₹${totalRevenue}`,
            color: "var(--success)",
          },
          { label: "Pending", value: `₹${pendingAmount}`, color: "#ffb74d" },
          {
            label: "Total Invoices",
            value: invoices.length,
            color: "var(--gold)",
          },
        ].map((s) => (
          <div key={s.label} className="card invoice-stat">
            <div className="invoice-stat-label">{s.label}</div>
            <div className="invoice-stat-value" style={{ color: s.color }}>
              {s.value}
            </div>
          </div>
        ))}
      </div>

      {loading ? (
        <div className="loading">Loading invoices…</div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Invoice #</th>
                <th>Client</th>
                <th>Service</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv._id}>
                  <td style={{ color: "var(--gold)", fontWeight: 600 }}>
                    {inv.invoiceNumber}
                  </td>
                  <td>
                    <div style={{ fontWeight: 500, color: "var(--cream)" }}>
                      {inv.userId?.name || "—"}
                    </div>
                    <div style={{ fontSize: "0.78rem", color: "var(--muted)" }}>
                      {inv.userId?.email}
                    </div>
                  </td>
                  <td>{inv.serviceId?.name || "—"}</td>
                  <td
                    style={{
                      color: "var(--gold)",
                      fontFamily: "var(--font-display)",
                      fontSize: "1.05rem",
                    }}
                  >
                    ₹{inv.totalAmount}
                  </td>
                  <td>
                    <span className={`badge badge-${inv.paymentStatus}`}>
                      {inv.paymentStatus}
                    </span>
                  </td>
                  <td style={{ fontSize: "0.82rem" }}>
                    {new Date(inv.createdAt).toLocaleDateString("en-IN")}
                  </td>
                  <td>
                    {inv.paymentStatus === "unpaid" && (
                      <button
                        className="btn btn-success btn-sm"
                        onClick={() => handleMarkPaid(inv._id)}
                      >
                        Mark Paid
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {invoices.length === 0 && (
                <tr>
                  <td colSpan={7} className="empty-row">
                    No invoices yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminInvoices;
