import { useEffect, useState } from "react";
import API from "../../services/api";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    try {
      const res = await API.get("/orders/all");
      setOrders(res.data);
    } catch (err) {
      console.error("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/orders/${id}/status`, { status });
      loadOrders();
    } catch (err) {
      alert("Failed to update status");
    }
  };

  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case "delivered": return "bg-success-subtle text-success";
      case "shipped": return "bg-primary-subtle text-primary";
      case "cancelled": return "bg-danger-subtle text-danger";
      case "placed": return "bg-warning-subtle text-warning";
      default: return "bg-secondary-subtle text-secondary";
    }
  };

  return (
    <div className="admin-table-container">
      <div className="p-4 bg-white border-bottom">
        <h5 className="mb-0 fw-bold">Recent Orders</h5>
      </div>

      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              <th>User Name</th>
              <th>Total Amount</th>
              <th>Status</th>
              <th className="text-end">Update Status</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="4" className="text-center py-5">Loading orders...</td></tr>
            ) : orders.map(o => (
              <tr key={o._id}>
                <td className="fw-semibold">{o.user?.name || "Guest User"}</td>
                <td className="fw-bold text-dark">₹{o.totalAmount.toLocaleString()}</td>
                <td>
                  <span className={`badge ${getStatusBadge(o.status)} px-3 py-2 rounded-pill`}>
                    {o.status}
                  </span>
                </td>
                <td className="text-end">
                  <select
                    className="form-select form-select-sm d-inline-block w-auto border-0 bg-light"
                    value={o.status}
                    onChange={e => updateStatus(o._id, e.target.value)}
                  >
                    <option>Placed</option>
                    <option>Shipped</option>
                    <option>Delivered</option>
                    <option>Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
            {!loading && orders.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center py-5 text-muted">
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
