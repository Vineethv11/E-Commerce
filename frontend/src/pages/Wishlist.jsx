import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import { FaHeartBroken } from "react-icons/fa";
import "../pages/Wishlist.css";

export default function Wishlist() {
  const [wishlist, setWishlist] = useState([]);

  const loadWishlist = async () => {
    const res = await API.get("/wishlist");
    setWishlist(res.data);
  };

  useEffect(() => {
    loadWishlist();
  }, []);

  const removeFromWishlist = async (id) => {
    await API.post(`/wishlist/${id}`);
    loadWishlist();
  };

  return (
    <>
      <Navbar />

      <div className="wishlist-container">
        <h3 className="wishlist-title">My Wishlist</h3>

        {wishlist.length === 0 ? (
          <div className="wishlist-empty">
            <img
              src="https://cdn-icons-png.flaticon.com/512/4076/4076504.png"
              alt="Empty Wishlist"
            />
            <h5>Your wishlist is empty</h5>
            <p>Save your favourite electronics here ❤️</p>
          </div>
        ) : (
          <div className="row">
            {wishlist.map(product => (
              <div key={product._id} className="col-md-3 col-sm-6 mb-4">
                <div className="wishlist-card">
                  <div className="wishlist-img">
                    <img
                      src={product.images?.[0]}
                      alt={product.name}
                    />
                    <button
                      className="wishlist-remove"
                      onClick={() => removeFromWishlist(product._id)}
                    >
                      <FaHeartBroken />
                    </button>
                  </div>

                  <div className="wishlist-body">
                    <h6>{product.name}</h6>
                    <p className="price">₹{product.price}</p>
                    <button className="btn btn-primary w-100">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
