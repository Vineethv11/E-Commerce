import { Link } from "react-router-dom";

export default function AdminSidebar() {
  return (
    <div className="bg-dark text-white p-3" style={{ width: "230px" }}>
      <h4 className="mb-4 text-center">Admin Panel</h4>

      <Link className="d-block text-white mb-3" to="/admin">
        📊 Dashboard
      </Link>

      <Link className="d-block text-white mb-3" to="/admin/products">
        📦 Products
      </Link>

      <Link className="d-block text-white mb-3" to="/admin/orders">
        🧾 Orders
      </Link>

      <Link className="d-block text-white mb-3" to="/admin/users">
        👥 Users
      </Link>
      
      <Link to="/admin/add-product">➕ Add Product</Link>

    </div>
  );
}
