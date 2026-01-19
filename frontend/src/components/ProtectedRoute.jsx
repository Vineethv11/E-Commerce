import { Navigate, useLocation } from "react-router-dom";

/**
 * ProtectedRoute
 * @param children - component to render
 * @param adminOnly - restrict to admin users
 */
export default function ProtectedRoute({ children, adminOnly = false }) {
  const location = useLocation();

  // Get user from localStorage
  const user = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user"))
    : null;

  // Not logged in → redirect to login
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Admin-only route → block buyers
  if (adminOnly && user.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
