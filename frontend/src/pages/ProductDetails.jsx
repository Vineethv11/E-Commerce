import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";
import ReviewSection from "../components/ReviewSection";
export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    API.get(`/products/${id}`).then(res => setProduct(res.data));
  }, [id]);

  const addToCart = async () => {
    await API.post("/cart/add", { productId: product._id, quantity: 1 });
    alert("Added to cart");
  };
<ReviewSection productId={product._id} />
  if (!product) return <p className="text-center mt-5">Loading...</p>;

  return (
    <>
      <Navbar />
      <div className="container bg-white p-4 mt-4 shadow">
        <div className="row">
          <div className="col-md-5 text-center">
            <img src={product.images?.[0]} style={{ height: "300px" }} />
          </div>
          <div className="col-md-7">
            <h4>{product.name}</h4>
            <h5 className="text-success">₹{product.price}</h5>
            <p>{product.description}</p>
            <button className="btn btn-primary" onClick={addToCart}>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
