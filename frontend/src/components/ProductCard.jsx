import { FaHeart, FaCartPlus } from "react-icons/fa";
import API from "../services/api";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { isLoggedIn } from "../utils/auth";

export default function ProductCard({ product }) {
  const [liked, setLiked] = useState(false);
  const navigate = useNavigate();

  const toggleWishlist = async (e) => {
    e.stopPropagation(); // Prevent card click
    try {
      await API.post(`/wishlist/${product._id}`);
      setLiked(!liked);
    } catch {
      alert("Please login to use wishlist");
    }
  };

  const handleBuyNow = async () => {
    if (!isLoggedIn()) {
      navigate("/login");
      return;
    }
    try {
      await API.post("/cart/add", { productId: product._id, quantity: 1 });
      navigate("/cart");
    } catch (err) {
      console.error("Failed to add to cart", err);
      alert("Failed to add to cart");
    }
  };

  return (
    <div
      className="card h-100 position-relative shadow-sm"
      onClick={handleBuyNow}
      style={{ cursor: "pointer", transition: "transform 0.2s" }}
      onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.02)"}
      onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
    >
      <img
        src={product.images?.[0]}
        className="card-img-top p-3"
        alt={product.name}
        style={{ height: "180px", objectFit: "contain" }}
      />

      <FaHeart
        onClick={toggleWishlist}
        style={{
          position: "absolute",
          top: 15,
          right: 15,
          cursor: "pointer",
          color: liked ? "red" : "#ccc",
          fontSize: "1.2rem",
          zIndex: 10
        }}
      />

      <div className="card-body">
        <h6 className="card-title text-truncate">{product.name}</h6>
        <div className="d-flex justify-content-between align-items-center mt-2">
          <span className="h5 mb-0 text-success">₹{product.price}</span>
          <button className="btn btn-primary btn-sm rounded-pill px-3">
            <FaCartPlus className="me-1" /> Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
