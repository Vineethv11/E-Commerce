import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

/* ===== AUTH & ROUTE GUARDS ===== */
import ProtectedRoute from "./components/ProtectedRoute";

/* ===== COMMON PAGES ===== */
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";

/* ===== BUYER PAGES ===== */
import BuyerDashboard from "./pages/BuyerDashboard";
import Profile from "./pages/Profile";
import Orders from "./pages/buyer/Orders";
import Wishlist from "./pages/Wishlist";

/* ===== PRODUCT PAGES ===== */
import ProductList from "./pages/ProductList";
import ProductDetails from "./pages/ProductDetails";

/* ===== ADMIN PAGES ===== */
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AddProduct from "./pages/admin/AddProduct";
import EditProduct from "./pages/admin/EditProduct";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminOrders from "./pages/admin/AdminOrders";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

/* ===== PAYMENT PAGES ===== */
import PaymentSuccess from "./pages/PaymentSuccess";
import PaymentCancel from "./pages/PaymentCancel";

export default function App() {
  return (
    <Router>
      <Routes>

        {/* ================= AUTH ================= */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ================= BUYER ================= */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <BuyerDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />

        <Route
          path="/wishlist"
          element={
            <ProtectedRoute>
              <Wishlist />
            </ProtectedRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />

        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />

        {/* ================= PRODUCTS ================= */}
        <Route
          path="/products/:category"
          element={
            <ProtectedRoute>
              <ProductList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/product/:id"
          element={
            <ProtectedRoute>
              <ProductDetails />
            </ProtectedRoute>
          }
        />

        {/* ================= ADMIN ================= */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="add-product" element={<AddProduct />} />
          <Route path="product/edit/:id" element={<EditProduct />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="orders" element={<AdminOrders />} />
        </Route>

        {/* ================= PAYMENT ================= */}
        <Route
          path="/payment/success"
          element={
            <ProtectedRoute>
              <PaymentSuccess />
            </ProtectedRoute>
          }
        />

        <Route
          path="/payment/cancel"
          element={
            <ProtectedRoute>
              <PaymentCancel />
            </ProtectedRoute>
          }
        />

        {/* ================= DEFAULT ================= */}
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="*"
          element={<Navigate to="/" />}
        />

      </Routes>
    </Router>
  );
}
