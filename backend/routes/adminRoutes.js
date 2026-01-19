import express from "express";
import { verifyToken, verifyAdmin } from "../middleware/auth.js";
import Order from "../models/Order.js";
import Buyer from "../models/Buyer.js";
import Product from "../models/Product.js";

const router = express.Router();

/* ================= DASHBOARD COUNTS ================= */
router.get("/analytics", verifyToken, verifyAdmin, async (req, res) => {
  try {
    const users = await Buyer.countDocuments();
    const products = await Product.countDocuments();
    const orders = await Order.countDocuments();

    const revenueAgg = await Order.aggregate([
      { $match: { paymentStatus: "Paid" } },
      { $group: { _id: null, total: { $sum: "$totalAmount" } } }
    ]);

    res.json({
      users,
      products,
      orders,
      revenue: revenueAgg[0]?.total || 0
    });
  } catch (err) {
    res.status(500).json({ message: "Analytics error" });
  }
});

/* ================= SALES ANALYTICS (CHART DATA) ================= */
router.get("/sales-analytics", verifyToken, verifyAdmin, async (req, res) => {
  try {
    const sales = await Order.aggregate([
      { $match: { paymentStatus: "Paid" } },
      {
        $group: {
          _id: {
            month: { $month: "$createdAt" },
            year: { $year: "$createdAt" }
          },
          total: { $sum: "$totalAmount" }
        }
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } }
    ]);

    const formatted = sales.map(s => ({
      date: `${s._id.month}/${s._id.year}`,
      amount: s.total
    }));

    res.json(formatted);
  } catch (err) {
    res.status(500).json({ message: "Sales analytics error" });
  }
});

export default router;
