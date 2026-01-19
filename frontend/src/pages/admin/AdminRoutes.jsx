import { Routes, Route } from "react-router-dom";
import AdminDashboard from "./AdminDashboard";
import AddProduct from "./AddProduct";

export default function AdminRoutes() {
  return (
    <Routes>
      <Route index element={<AdminDashboard />} />
      <Route path="add-product" element={<AddProduct />} />
      {/* later */}
      {/* <Route path="products" element={<AdminProducts />} /> */}
    </Routes>
  );
}
