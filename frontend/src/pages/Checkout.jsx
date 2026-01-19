import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

export default function Checkout() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    zip: ""
  });

  const handlePlaceOrder = async (method = "cod") => {
    // Basic validation
    if (Object.values(address).some(val => !val)) {
      alert("Please fill all address fields");
      return;
    }

    setLoading(true);
    try {
      const res = await API.post("/orders/create", {
        shippingAddress: address,
        paymentMethod: method
      });

      const orderId = res.data.order._id;

      if (method === "stripe") {
        const stripeRes = await API.post("/stripe/create-session", { orderId });
        window.location.href = stripeRes.data.url;
      } else {
        alert("Order placed successfully! (COD)");
        navigate("/orders");
      }
    } catch (err) {
      console.error("Checkout error:", err);
      alert(err.response?.data?.message || "Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container mt-5" style={{ maxWidth: '600px' }}>
        <div className="card shadow border-0 rounded-4">
          <div className="card-body p-4">
            <h4 className="mb-4">Shipping Details</h4>

            <div className="row g-2">
              <div className="col-12 mb-2">
                <input
                  className="form-control"
                  placeholder="Full Name"
                  value={address.fullName}
                  onChange={e => setAddress({ ...address, fullName: e.target.value })}
                />
              </div>
              <div className="col-12 mb-2">
                <input
                  className="form-control"
                  placeholder="Phone Number"
                  value={address.phone}
                  onChange={e => setAddress({ ...address, phone: e.target.value })}
                />
              </div>
              <div className="col-12 mb-2">
                <input
                  className="form-control"
                  placeholder="Street / Apartment"
                  value={address.street}
                  onChange={e => setAddress({ ...address, street: e.target.value })}
                />
              </div>
              <div className="col-md-6 mb-2">
                <input
                  className="form-control"
                  placeholder="City"
                  value={address.city}
                  onChange={e => setAddress({ ...address, city: e.target.value })}
                />
              </div>
              <div className="col-md-3 mb-2">
                <input
                  className="form-control"
                  placeholder="State"
                  value={address.state}
                  onChange={e => setAddress({ ...address, state: e.target.value })}
                />
              </div>
              <div className="col-md-3 mb-2">
                <input
                  className="form-control"
                  placeholder="Zip"
                  value={address.zip}
                  onChange={e => setAddress({ ...address, zip: e.target.value })}
                />
              </div>
            </div>

            <hr className="my-4 text-muted" />

            <div className="d-grid gap-2">
              <button
                className="btn btn-primary btn-lg rounded-pill"
                onClick={() => handlePlaceOrder("stripe")}
                disabled={loading}
              >
                {loading ? "Processing..." : "Pay with Card (Stripe)"}
              </button>
              <button
                className="btn btn-outline-secondary btn-lg rounded-pill"
                onClick={() => handlePlaceOrder("cod")}
                disabled={loading}
              >
                Pay with Cash on Delivery
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
