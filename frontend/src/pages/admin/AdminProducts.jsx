import { useEffect, useState } from "react";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const loadProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Failed to load products");
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await API.delete(`/products/${id}`);
      loadProducts();
    } catch (err) {
      alert("Failed to delete product");
    }
  };

  return (
    <div className="admin-table-container">
      <div className="p-4 d-flex justify-content-between align-items-center bg-white border-bottom">
        <h5 className="mb-0 fw-bold">All Products</h5>
        <button
          className="btn btn-primary d-flex align-items-center gap-2"
          onClick={() => navigate("/admin/add-product")}
        >
          <FaPlus /> Add Product
        </button>
      </div>

      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Price</th>
              <th>Stock</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p._id}>
                <td className="fw-semibold">{p.name}</td>
                <td className="text-success fw-bold">₹{p.price.toLocaleString()}</td>
                <td>
                  <span className={`badge ${p.stock > 10 ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'}`}>
                    {p.stock} in stock
                  </span>
                </td>
                <td className="text-end">
                  <button
                    className="btn btn-light btn-sm me-2 text-primary"
                    onClick={() => navigate(`/admin/product/edit/${p._id}`)}
                    title="Edit"
                  >
                    <FaEdit />
                  </button>
                  <button
                    className="btn btn-light btn-sm text-danger"
                    onClick={() => deleteProduct(p._id)}
                    title="Delete"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center py-5 text-muted">
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
