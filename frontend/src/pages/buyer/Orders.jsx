import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import API from "../../services/api";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    API.get("/orders/my").then(res => setOrders(res.data));
  }, []);

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h4>My Orders</h4>

        {orders.length === 0 ? (
          <p>No orders placed yet.</p>
        ) : (
          orders.map(order => (
            <div key={order._id} className="card mb-3 p-3">
              <div className="d-flex justify-content-between">
                <strong>Order #{order._id.slice(-6)}</strong>
                <span className="badge bg-success">
                  {order.status}
                </span>
              </div>

              <p className="mb-1">Total: ₹{order.total}</p>
              <p className="text-muted">
                Placed on {new Date(order.createdAt).toLocaleDateString()}
              </p>

              <ul>
                {order.items.map(item => (
                  <li key={item.product._id}>
                    {item.product.name} × {item.qty}
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>
    </>
  );
}
