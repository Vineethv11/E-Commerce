import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import OrderTimeline from "../components/OrderTimeline";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    const res = await API.get("/orders/my-orders");
    setOrders(res.data);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const cancelOrder = async (orderId) => {
    if (!window.confirm("Cancel this order?")) return;

    await API.put(`/orders/cancel/${orderId}`);
    alert("Order cancelled");
    fetchOrders();
  };

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h4>My Orders</h4>

        {orders.map(order => (
          <div key={order._id} className="card p-3 mb-3">
            <p><b>Order ID:</b> {order._id}</p>
            <p><b>Total:</b> ₹{order.totalAmount}</p>
            <p><b>Status:</b> {order.orderStatus}</p>

            {order.orderStatus !== "Delivered" &&
             order.orderStatus !== "Cancelled" && (
              <button
                className="btn btn-outline-danger btn-sm mt-2"
                onClick={() => cancelOrder(order._id)}
              >
                Cancel Order
              </button>
            )}

            <OrderTimeline status={order.orderStatus} />
          </div>
        ))}
      </div>
    </>
  );
}
