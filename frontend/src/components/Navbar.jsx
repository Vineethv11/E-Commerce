import { Link, useNavigate } from "react-router-dom";
import { getUser, isLoggedIn, logout } from "../utils/auth";
import "../components/Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const user = getUser();
  const loggedIn = isLoggedIn();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="rd-navbar">
      <Link to="/" className="rd-logo">
        Gadget<span>Wave</span>
      </Link>

      <div className="rd-search">
        <input type="text" placeholder="Search Products & Brands" />
      </div>

      <div className="rd-actions">
        {loggedIn ? (
          <>
            <Link to="/dashboard" className="rd-user-name">👤 {user?.name}</Link>
            {user?.role === "admin" && (
              <Link to="/admin" className="text-warning fw-bold">Admin Panel</Link>
            )}
            <Link to="/cart">🛒 Cart</Link>
            <Link to="/wishlist">Wishlist ❤️</Link>
            <button onClick={handleLogout} className="btn-logout-link">Logout</button>
          </>
        ) : (
          <>
            <Link to="/cart">🛒 Cart</Link>
            <Link to="/wishlist">Wishlist ❤️</Link>
            <Link to="/login">👤 Login</Link>
          </>
        )}
      </div>
    </nav>
  );
}
