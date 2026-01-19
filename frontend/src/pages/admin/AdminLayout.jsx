import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  FaTachometerAlt,
  FaBox,
  FaClipboardList,
  FaUsers,
  FaPlusCircle,
  FaSignOutAlt
} from "react-icons/fa";
import "../../pages/admin/admin.css";

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path ? "active" : "";

  return (
    <div className="admin-layout">

      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        <div className="sidebar-brand">
          <span>GadgetWave Admin</span>
        </div>

        <ul className="sidebar-menu">
          <li className={isActive("/admin")}>
            <Link to="/admin">
              <FaTachometerAlt /> <span>Dashboard</span>
            </Link>
          </li>

          <li className={isActive("/admin/products")}>
            <Link to="/admin/products">
              <FaBox /> <span>Products</span>
            </Link>
          </li>

          <li className={isActive("/admin/orders")}>
            <Link to="/admin/orders">
              <FaClipboardList /> <span>Orders</span>
            </Link>
          </li>

          <li className={isActive("/admin/users")}>
            <Link to="/admin/users">
              <FaUsers /> <span>Users</span>
            </Link>
          </li>

          <li className={`add-product ${isActive("/admin/add-product")}`}>
            <Link to="/admin/add-product">
              <FaPlusCircle /> <span>Add Product</span>
            </Link>
          </li>
        </ul>
      </aside>

      {/* MAIN */}
      <main className="admin-main">
        <header className="admin-header">
          <h4>
            {location.pathname === "/admin" ? "Dashboard Overview" :
              location.pathname === "/admin/products" ? "Product Management" :
                location.pathname === "/admin/orders" ? "Order Management" :
                  location.pathname === "/admin/users" ? "User Management" :
                    location.pathname === "/admin/add-product" ? "Add New Product" : "Admin Panel"}
          </h4>
          <button
            className="btn btn-outline-danger btn-sm d-flex align-items-center gap-2"
            onClick={() => {
              localStorage.clear();
              navigate("/login");
            }}
          >
            <FaSignOutAlt /> Logout
          </button>
        </header>

        <section className="admin-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}
