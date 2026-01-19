import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";
import { getUser } from "../utils/auth";
import { FaMapMarkerAlt, FaShieldAlt } from "react-icons/fa";

export default function Cart() {
  const [cart, setCart] = useState(null);
  const [address, setAddress] = useState("");
  const [saveMsg, setSaveMsg] = useState("");
  const navigate = useNavigate();
  const user = getUser();

  /* ================= FETCH CART ================= */
  const fetchCart = async () => {
    try {
      const res = await API.get("/cart");
      setCart(res.data);
    } catch (err) {
      console.error("Failed to fetch cart", err);
    }
  };

  useEffect(() => {
    fetchCart();
    if (user?.address) {
      setAddress(user.address);
    }
  }, []);

  /* ================= UPDATE QUANTITY ================= */
  const updateQty = async (productId, qty) => {
    if (qty < 1) return;
    await API.put(`/cart/update/${productId}`, { quantity: qty });
    fetchCart();
  };

  /* ================= REMOVE ITEM ================= */
  const removeItem = async (productId) => {
    await API.delete(`/cart/remove/${productId}`);
    fetchCart();
  };

  /* ================= CLEAR CART ================= */
  const clearCart = async () => {
    await API.delete("/cart/clear");
    fetchCart();
  };

  /* ================= SAVE ADDRESS ================= */
  const handleSaveAddress = async () => {
    if (!address) {
      setSaveMsg("Please enter an address");
      return;
    }

    try {
      await API.put("/auth/profile", {
        name: user.name,
        phone: user.phone,
        address
      });

      localStorage.setItem(
        "user",
        JSON.stringify({ ...user, address })
      );

      setSaveMsg("Address saved successfully ✅");
      setTimeout(() => setSaveMsg(""), 3000);
    } catch {
      setSaveMsg("Failed to save address");
    }
  };

  /* ================= STRIPE CHECKOUT ================= */
  const proceedToCheckout = () => {
    navigate("/checkout");
  };

  /* ================= EMPTY CART ================= */
  if (!cart || cart.items.length === 0) {
    return (
      <>
        <Navbar />
        <div className="container text-center mt-5 py-5 bg-white rounded shadow-sm">
          <div className="display-1 mb-4">🛒</div>
          <h4>Your cart is empty</h4>
          <p className="text-muted">
            Looks like you haven't added anything yet.
          </p>
          <Link
            to="/products/mobiles"
            className="btn btn-primary mt-3 px-4 rounded-pill"
          >
            Continue Shopping
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="container mt-4 mb-5">
        <h4 className="mb-4">
          My Cart
          <span className="badge bg-primary ms-2">
            {cart.items.length} Items
          </span>
        </h4>

        <div className="row">
          {/* ================= CART ITEMS ================= */}
          <div className="col-md-8">
            <div className="card shadow-sm border-0 rounded-4">
              <div className="card-body p-0">
                {cart.items.map((item, index) => (
                  <div
                    key={item.product._id}
                    className={`p-3 ${index !== cart.items.length - 1 ? "border-bottom" : ""
                      }`}
                  >
                    <div className="row align-items-center">
                      <div className="col-md-2 col-3 text-center">
                        <img
                          src={item.product.images?.[0]}
                          alt={item.product.name}
                          style={{
                            height: "80px",
                            objectFit: "contain"
                          }}
                        />
                      </div>

                      <div className="col-md-5 col-9">
                        <h6>{item.product.name}</h6>
                        <p className="text-success fw-bold mb-0">
                          ₹{item.price}
                        </p>
                      </div>

                      <div className="col-md-3 col-8 mt-3 mt-md-0">
                        <div
                          className="input-group input-group-sm"
                          style={{ width: "100px" }}
                        >
                          <button
                            className="btn btn-outline-secondary"
                            onClick={() =>
                              updateQty(
                                item.product._id,
                                item.quantity - 1
                              )
                            }
                          >
                            −
                          </button>

                          <span className="input-group-text bg-white">
                            {item.quantity}
                          </span>

                          <button
                            className="btn btn-outline-secondary"
                            onClick={() =>
                              updateQty(
                                item.product._id,
                                item.quantity + 1
                              )
                            }
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="col-md-2 col-4 text-end">
                        <button
                          className="btn btn-link text-danger p-0"
                          onClick={() =>
                            removeItem(item.product._id)
                          }
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ================= ADDRESS ================= */}
            <div className="card mt-4 shadow-sm border-0 rounded-4">
              <div className="card-body">
                <h5 className="mb-3">
                  <FaMapMarkerAlt className="me-2 text-danger" />
                  Delivery Address
                </h5>

                <textarea
                  className="form-control mb-2"
                  rows="3"
                  placeholder="Enter full delivery address"
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                />

                <div className="d-flex justify-content-between">
                  <span className="small text-success">
                    {saveMsg}
                  </span>
                  <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={handleSaveAddress}
                  >
                    Save Address
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ================= PRICE SUMMARY ================= */}
          <div className="col-md-4 mt-4 mt-md-0">
            <div
              className="card shadow-sm border-0 rounded-4 sticky-top"
              style={{ top: "20px" }}
            >
              <div className="card-body">
                <h5 className="mb-3">Price Details</h5>

                <div className="d-flex justify-content-between mb-2">
                  <span>Total Items</span>
                  <span>
                    {cart.items.reduce(
                      (sum, i) => sum + i.quantity,
                      0
                    )}
                  </span>
                </div>

                <div className="d-flex justify-content-between mb-3">
                  <strong>Total Amount</strong>
                  <strong className="text-success">
                    ₹{cart.totalPrice}
                  </strong>
                </div>

                <p className="text-success small">
                  <FaShieldAlt className="me-1" />
                  Secure Payments
                </p>

                <button
                  className="btn btn-primary btn-lg w-100 rounded-pill fw-bold"
                  onClick={proceedToCheckout}
                >
                  Proceed to Checkout
                </button>

                <button
                  className="btn btn-link text-danger w-100 mt-2"
                  onClick={clearCart}
                >
                  Empty Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
