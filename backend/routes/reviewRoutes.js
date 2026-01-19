import express from "express";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import Review from "../models/Review.js";
import Product from "../models/Product.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

// Use centralized verifyToken middleware

// Add review
router.post("/add", verifyToken, async (req, res) => {
  try {
    const { productId, rating, comment } = req.body;

    if (!mongoose.Types.ObjectId.isValid(productId))
      return res.status(400).json({ message: "Invalid Product ID" });

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const review = new Review({
      user: req.user.id,
      product: productId,
      rating,
      comment
    });

    await review.save();

    // Update product average rating
    const reviews = await Review.find({ product: productId });
    product.numReviews = reviews.length;
    product.ratings = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

    await product.save();

    res.status(201).json({ message: "Review added", review });

  } catch (err) {
    res.status(500).json({ message: "Failed to add review", error: err });
  }
});

// Get reviews for a product
router.get("/product/:productId", async (req, res) => {
  try {
    const { productId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(productId))
      return res.status(400).json({ message: "Invalid Product ID" });

    const reviews = await Review.find({ product: productId }).populate("user", "name email");
    res.status(200).json(reviews);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch reviews", error: err });
  }
});

export default router;
