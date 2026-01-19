import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";
import CategoryStrip from "../components/CategoryStrip";
import ProductCard from "../components/ProductCard";

/* 🔥 CATEGORY SLUG MAP */
const CATEGORY_MAP = {
  mobiles: "smartphones",
  laptops: "computers",
  accessories: "accessories",
  tablets: "tablets",
  audio: "audio",
  televisions: "televisions",
};

export default function ProductList() {
  const { category, query } = useParams();

  const [products, setProducts] = useState([]);
  const [display, setDisplay] = useState([]);
  const [page, setPage] = useState(1);

  const perPage = 8;

  /* 🔥 FETCH PRODUCTS */
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await API.get("/products");
        let data = res.data || [];

        /* CATEGORY FILTER */
        if (category) {
          const mappedSlug = CATEGORY_MAP[category] || category;
          data = data.filter(
            p => p.category?.slug === mappedSlug
          );
        }

        /* SEARCH FILTER */
        if (query) {
          data = data.filter(p =>
            p.name.toLowerCase().includes(query.toLowerCase())
          );
        }

        setProducts(data);
        setDisplay(data);
        setPage(1);
      } catch (err) {
        console.error("Failed to load products", err);
      }
    };

    fetchProducts();
  }, [category, query]);

  /* SORT */
  const sortLowHigh = () => {
    setDisplay([...display].sort((a, b) => a.price - b.price));
    setPage(1);
  };

  /* BRAND FILTER */
  const filterBrand = brand => {
    setDisplay(products.filter(p => p.brand?.name === brand));
    setPage(1);
  };

  /* PAGINATION */
  const pages = Math.ceil(display.length / perPage);
  const shown = display.slice(
    (page - 1) * perPage,
    page * perPage
  );

  return (
    <>
      <Navbar />
      <CategoryStrip />

      <div className="container-fluid mt-3">
        <div className="row">

          {/* FILTER SIDEBAR */}
          <div className="col-md-2 bg-white p-3 border-end">
            <button
              className="btn btn-outline-primary w-100 mb-3"
              onClick={sortLowHigh}
            >
              Price: Low → High
            </button>

            <h6 className="mb-2">Brands</h6>
            {[...new Set(products.map(p => p.brand?.name).filter(Boolean))].map(
              brand => (
                <div
                  key={brand}
                  onClick={() => filterBrand(brand)}
                  style={{ cursor: "pointer", marginBottom: "6px" }}
                >
                  {brand}
                </div>
              )
            )}

            <button
              className="btn btn-sm btn-secondary mt-3"
              onClick={() => {
                setDisplay(products);
                setPage(1);
              }}
            >
              Clear Filters
            </button>
          </div>

          {/* PRODUCT GRID */}
          <div className="col-md-10">
            {shown.length === 0 ? (
              <div className="text-center mt-5">
                <h5>No products found</h5>
              </div>
            ) : (
              <div className="row">
                {shown.map(product => (
                  <div key={product._id} className="col-md-3 mb-4">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            )}

            {/* PAGINATION */}
            {pages > 1 && (
              <ul className="pagination justify-content-center mt-3">
                {[...Array(pages)].map((_, i) => (
                  <li
                    key={i}
                    className={`page-item ${page === i + 1 ? "active" : ""}`}
                  >
                    <button
                      className="page-link"
                      onClick={() => setPage(i + 1)}
                    >
                      {i + 1}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

        </div>
      </div>
    </>
  );
}
