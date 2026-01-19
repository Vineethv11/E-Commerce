import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import { getUser } from "../utils/auth";
import API from "../services/api";
import ProductCard from "../components/ProductCard";

export default function BuyerDashboard() {
  const user = getUser();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data || []);
    } catch (err) {
      console.error("Failed to load products", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h3>Welcome, {user?.name} 👋</h3>
            <p className="text-muted">Manage your account and explore our latest products</p>
          </div>
          <div className="d-flex gap-2">
            {user?.role === "admin" && (
              <div className="btn-group">
                <Link to="/admin" className="btn btn-dark">Admin Dashboard</Link>
                <Link to="/admin/add-product" className="btn btn-outline-dark">Add Product</Link>
                <Link to="/admin/orders" className="btn btn-outline-dark">Orders</Link>
              </div>
            )}
            <Link to="/orders" className="btn btn-primary btn-sm">My Orders</Link>
            <Link to="/wishlist" className="btn btn-outline-danger btn-sm">Wishlist</Link>
          </div>
        </div>

        <div className="row mt-4">
          <div className="col-12">
            <h4 className="mb-3">Explore Products</h4>
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-5 bg-light rounded">
                <p>No products found.</p>
              </div>
            ) : (
              <div className="row">
                {products.map(product => (
                  <div key={product._id} className="col-md-3 mb-4">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
