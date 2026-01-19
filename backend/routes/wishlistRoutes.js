import express from "express";
import Buyer from "../models/Buyer.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

/* ================= TOGGLE WISHLIST ================= */
router.post("/:productId", verifyToken, async (req, res) => {
  try {
    const { productId } = req.params;
    const user = req.user;

    const exists = user.wishlist.some(
      id => id.toString() === productId
    );

    if (exists) {
      // REMOVE
      user.wishlist = user.wishlist.filter(
        id => id.toString() !== productId
      );
    } else {
      // ADD
      user.wishlist.push(productId);
    }

    await user.save();

    res.json({
      message: exists ? "Removed from wishlist" : "Added to wishlist",
      wishlist: user.wishlist
    });
  } catch (err) {
    res.status(500).json({ message: "Wishlist update failed" });
  }
});

/* ================= GET WISHLIST ================= */
router.get("/", verifyToken, async (req, res) => {
  try {
    const user = await Buyer.findById(req.user._id)
      .populate("wishlist");

    res.json(user.wishlist);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch wishlist" });
  }
});

export default router;
