import { useEffect, useState } from "react";
import API from "../services/api";

export default function ReviewSection({ productId }) {
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  useEffect(() => {
    API.get(`/reviews/product/${productId}`).then(res => setReviews(res.data));
  }, [productId]);

  const submitReview = async () => {
    await API.post("/reviews/add", { productId, rating, comment });
    alert("Review added");
    setComment("");
  };

  return (
    <div className="mt-4">
      <h5>Ratings & Reviews</h5>

      {reviews.map(r => (
        <div key={r._id} className="border-bottom mb-2">
          <strong>{r.user?.name}</strong> ⭐{r.rating}
          <p>{r.comment}</p>
        </div>
      ))}

      <select className="form-select mb-2" onChange={e => setRating(e.target.value)}>
        {[5,4,3,2,1].map(n => <option key={n}>{n}</option>)}
      </select>

      <textarea
        className="form-control mb-2"
        placeholder="Write a review"
        value={comment}
        onChange={e => setComment(e.target.value)}
      />

      <button className="btn btn-outline-primary" onClick={submitReview}>
        Submit Review
      </button>
    </div>
  );
}
