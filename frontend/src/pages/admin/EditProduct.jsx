import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../services/api";

export default function EditProduct() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        description: "",
        price: "",
        stock: "",
        category: "",
        brand: "",
        newImages: ""
    });

    const [currentImages, setCurrentImages] = useState([]);
    const [categories, setCategories] = useState([]);
    const [brands, setBrands] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState("");

    /* ================= LOAD DATA ================= */
    useEffect(() => {
        const loadData = async () => {
            try {
                const [productRes, catRes, brandRes] = await Promise.all([
                    API.get(`/products/${id}`),
                    API.get("/category"),
                    API.get("/brand")
                ]);

                setCategories(catRes.data);
                setBrands(brandRes.data);

                const p = productRes.data;
                setForm({
                    name: p.name,
                    description: p.description,
                    price: p.price,
                    stock: p.stock,
                    category: p.category?._id || p.category, // Handle populated vs unpopulated
                    brand: p.brand?._id || p.brand,
                    newImages: ""
                });
                setCurrentImages(p.images || []);

            } catch (err) {
                console.error("Failed to load data", err);
                setMessage("danger:Failed to load product data");
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, [id]);

    /* ================= HANDLE CHANGE ================= */
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    /* ================= REMOVE IMAGE ================= */
    const handleRemoveImage = (indexToRemove) => {
        setCurrentImages(currentImages.filter((_, i) => i !== indexToRemove));
    };

    /* ================= SUBMIT ================= */
    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setMessage("");

        // Merge current images with new images
        const newImageUrls = form.newImages
            .split(",")
            .map(i => i.trim())
            .filter(i => i);

        const finalImages = [...currentImages, ...newImageUrls];

        try {
            await API.put(`/products/${id}`, {
                ...form,
                price: Number(form.price),
                stock: Number(form.stock),
                images: finalImages
            });

            setMessage("success:Product updated successfully ✅");
            // Optional: Redirect after success
            // setTimeout(() => navigate("/admin/products"), 1500);

            // Clear new images field
            setForm(prev => ({ ...prev, newImages: "" }));
            setCurrentImages(finalImages);

        } catch (err) {
            setMessage("danger:Failed to update product");
        } finally {
            setSubmitting(false);
        }
    };

    const isSuccess = message.startsWith("success:");
    const displayMsg = message.split(":")[1];

    if (loading) return <div className="p-5 text-center">Loading...</div>;

    return (
        <div className="admin-form-card" style={{ maxWidth: "800px", margin: "0 auto" }}>
            <div className="d-flex align-items-center justify-content-between mb-4 border-bottom pb-3">
                <h5 className="mb-0 fw-bold">Edit Product</h5>
                <button className="btn btn-sm btn-outline-secondary" onClick={() => navigate("/admin/products")}>
                    Cancel
                </button>
            </div>

            {message && (
                <div className={`alert alert-${isSuccess ? 'success' : 'danger'} border-0 shadow-sm mb-4`}>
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
                            required
                        />
                    </div>

                    <div className="col-12">
                        <label className="form-label fw-semibold">Description</label>
                        <textarea
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            className="form-control bg-light border-0"
                            rows="4"
                        />
                    </div>

                    <div className="col-md-6">
                        <label className="form-label fw-semibold">Price (₹)</label>
                        <input
                            name="price"
                            type="number"
                            value={form.price}
                            onChange={handleChange}
                            className="form-control bg-light border-0"
                            required
                        />
                    </div>

                    <div className="col-md-6">
                        <label className="form-label fw-semibold">Stock</label>
                        <input
                            name="stock"
                            type="number"
                            value={form.stock}
                            onChange={handleChange}
                            className="form-control bg-light border-0"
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
                            <option value="">Select Category</option>
                            {categories.map(c => (
                                <option key={c._id} value={c._id}>{c.name}</option>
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
                            <option value="">Select Brand</option>
                            {brands.map(b => (
                                <option key={b._id} value={b._id}>{b.name}</option>
                            ))}
                        </select>
                    </div>

                    {/* IMAGE MANAGEMENT */}
                    <div className="col-12">
                        <label className="form-label fw-semibold">Manage Images</label>

                        {/* EXISTING IMAGES */}
                        {currentImages.length > 0 && (
                            <div className="d-flex flex-wrap gap-3 mb-3">
                                {currentImages.map((img, idx) => (
                                    <div key={idx} className="position-relative" style={{ width: "100px", height: "100px" }}>
                                        <img
                                            src={img}
                                            alt="product"
                                            className="w-100 h-100 object-fit-cover rounded border"
                                        />
                                        <button
                                            type="button"
                                            className="btn btn-danger btn-sm p-0 position-absolute top-0 end-0 rounded-circle"
                                            style={{ width: "20px", height: "20px", transform: "translate(30%, -30%)" }}
                                            onClick={() => handleRemoveImage(idx)}
                                        >
                                            &times;
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* ADD NEW IMAGES */}
                        <label className="form-label small text-muted">Add New Images (comma separated URLs)</label>
                        <textarea
                            name="newImages"
                            value={form.newImages}
                            onChange={handleChange}
                            className="form-control bg-light border-0"
                            rows="2"
                            placeholder="https://example.com/new-image.jpg"
                        />
                    </div>

                    <div className="col-12 mt-4">
                        <button
                            className="btn btn-primary w-100 py-3 fw-bold shadow-sm"
                            disabled={submitting}
                            type="submit"
                        >
                            {submitting ? "Updating..." : "Update Product"}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}
