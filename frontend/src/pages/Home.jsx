import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import CategoryStrip from "../components/CategoryStrip";
import HomeCarousel from "../components/HomeCarousel";
import ProductCard from "../components/ProductCard";
import API from "../services/api";
import "../pages/Home.css";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await API.get("/products");
        // Show top 8 products
        setProducts(res.data.slice(0, 8));
      } catch (err) {
        console.error("Failed to load home products", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <>
      <Navbar />
      <CategoryStrip />
      <HomeCarousel />

      {/* 🔵 FEATURED CATEGORIES */}
      <div className="container mt-5">
        <h4 className="section-title">Shop by Category</h4>

        <div className="row text-center mt-3">
          {[
            { name: "Mobiles", icon: "📱" },
            { name: "Laptops", icon: "💻" },
            { name: "Headphones", icon: "🎧" },
            { name: "Accessories", icon: "🔌" }
          ].map(cat => (
            <div className="col-md-3 col-6 mb-3" key={cat.name}>
              <div className="category-card">
                <div className="icon">{cat.icon}</div>
                <p>{cat.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 🔥 TRENDING PRODUCTS */}
      <div className="container mt-5 mb-5">
        <h4 className="section-title">Trending Products</h4>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <div className="row mt-3">
            {products.length > 0 ? (
              products.map(product => (
                <div key={product._id} className="col-md-3 col-sm-6 mb-4">
                  <ProductCard product={product} />
                </div>
              ))
            ) : (
              <p className="text-muted text-center">No products found.</p>
            )}
          </div>
        )}
      </div>

      {/* 🔵 FOOTER */}
      <footer className="footer mt-5">
        <div className="container text-center text-white">
          <p>© 2026 GadgetWave. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
