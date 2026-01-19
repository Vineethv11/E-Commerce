import express from "express";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import Payment from "../models/Payment.js";
import Order from "../models/Order.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

// Use centralized verifyToken middleware

// Log payment for an order
router.post("/log", verifyToken, async (req, res) => {
  try {
    const { orderId, transactionId, provider, status, amount } = req.body;

    if (!mongoose.Types.ObjectId.isValid(orderId))
      return res.status(400).json({ message: "Invalid Order ID" });

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    const payment = new Payment({
      order: orderId,
      transactionId,
      provider,
      status,
      amount
    });

    await payment.save();

    // Update order payment status if success
    if (status === "Success") {
      order.paymentStatus = "Paid";
      await order.save();
    }

    res.status(201).json({ message: "Payment logged", payment });

  } catch (err) {
    res.status(500).json({ message: "Failed to log payment", error: err });
  }
});

// Get payment details for an order
router.get("/order/:orderId", verifyToken, async (req, res) => {
  try {
    const { orderId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(orderId))
      return res.status(400).json({ message: "Invalid Order ID" });

    const payment = await Payment.findOne({ order: orderId });
    if (!payment) return res.status(404).json({ message: "Payment not found for this order" });

    res.status(200).json(payment);

  } catch (err) {
    res.status(500).json({ message: "Failed to fetch payment", error: err });
  }
});

export default router;
