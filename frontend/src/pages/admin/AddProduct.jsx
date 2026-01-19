import { useEffect, useState } from "react";
import API from "../../services/api";

export default function AddProduct() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    brand: "",
    images: ""
  });

  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  /* ================= LOAD CATEGORY & BRAND ================= */
  useEffect(() => {
    const loadData = async () => {
      try {
        const catRes = await API.get("/category");
        const brandRes = await API.get("/brand");
        setCategories(catRes.data);
        setBrands(brandRes.data);
      } catch (err) {
        console.error("Failed to load category/brand");
      }
    };
    loadData();
  }, []);

  /* ================= HANDLE CHANGE ================= */
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await API.post("/products", {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        images: form.images.split(",").map(i => i.trim()).filter(i => i)
      });

      setMessage("success:Product added successfully ✅");
      setForm({
        name: "",
        description: "",
        price: "",
        stock: "",
        category: "",
        brand: "",
        images: ""
      });
    } catch (err) {
      setMessage("danger:Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  const isSuccess = message.startsWith("success:");
  const displayMsg = message.split(":")[1];

  return (
    <div className="admin-form-card" style={{ maxWidth: "800px", margin: "0 auto" }}>
      <div className="d-flex align-items-center justify-content-between mb-4 border-bottom pb-3">
        <h5 className="mb-0 fw-bold">Create New Product</h5>
        <span className="text-muted small">Fill in the product details below</span>
      </div>

      {message && (
        <div className={`alert alert-${isSuccess ? 'success' : 'danger'} border-0 shadow-sm mb-4 d-flex align-items-center`}>
          {displayMsg}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="row g-4">
          <div className="col-12">
            <label className="form-label fw-semibold">Product Title</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="form-control form-control-lg bg-light border-0"
              placeholder="e.g. iPhone 15 Pro Max"
              required
            />
          </div>

          <div className="col-12">
            <label className="form-label fw-semibold">Product Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              className="form-control bg-light border-0"
              rows="4"
              placeholder="Provide a detailed description of the product..."
            />
          </div>

          <div className="col-md-6">
            <label className="form-label fw-semibold">Price (₹)</label>
            <div className="input-group">
              <span className="input-group-text bg-light border-0">₹</span>
              <input
                name="price"
                type="number"
                value={form.price}
                onChange={handleChange}
                className="form-control bg-light border-0"
                placeholder="0.00"
                required
              />
            </div>
          </div>

          <div className="col-md-6">
            <label className="form-label fw-semibold">Available Stock</label>
            <input
              name="stock"
              type="number"
              value={form.stock}
              onChange={handleChange}
              className="form-control bg-light border-0"
              placeholder="Quantity"
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label fw-semibold">Category</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="form-select bg-light border-0"
              required
            >
              <option value="">Choose category...</option>
              {categories.map(c => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-6">
            <label className="form-label fw-semibold">Brand</label>
            <select
              name="brand"
              value={form.brand}
              onChange={handleChange}
              className="form-select bg-light border-0"
            >
              <option value="">Choose brand...</option>
              {brands.map(b => (
                <option key={b._id} value={b._id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          <div className="col-12">
            <label className="form-label fw-semibold">
              Image URLs <span className="text-muted fw-normal">(Comma separated)</span>
            </label>
            <textarea
              name="images"
              value={form.images}
              onChange={handleChange}
              className="form-control bg-light border-0"
              rows="2"
              placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
            />
          </div>

          <div className="col-12 mt-5">
            <button
              className="btn btn-primary btn-lg w-100 fw-bold shadow-sm py-3"
              disabled={loading}
              type="submit"
            >
              {loading ? (
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
              ) : null}
              {loading ? "Creating Product..." : "Create Product"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
