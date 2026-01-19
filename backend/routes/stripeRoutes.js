import express from "express";
import Stripe from "stripe";
import { verifyToken } from "../middleware/auth.js";
import Order from "../models/Order.js";

const router = express.Router();

// Lazy initialize Stripe to ensure env vars are loaded
let stripe;
const getStripe = () => {
  if (!stripe) {
    if (!process.env.STRIPE_SECRET_KEY) {
      throw new Error("STRIPE_SECRET_KEY not found in environment variables");
    }
    stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  }
  return stripe;
};

router.post("/create-session", verifyToken, async (req, res) => {
  try {
    const { orderId } = req.body;

    if (!orderId) {
      return res.status(400).json({ message: "Order ID is required" });
    }

    const order = await Order.findById(orderId).populate("items.product");
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    /* STRIPE LINE ITEMS */
    const line_items = order.items.map(item => {
      if (!item.product) {
        throw new Error(`Product missing for item in order: ${item._id}`);
      }
      return {
        price_data: {
          currency: "inr",
          product_data: {
            name: item.product.name,
          },
          unit_amount: Math.round(item.price * 100)
        },
        quantity: item.quantity
      };
    });

    const session = await getStripe().checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url: `${process.env.CLIENT_URL}/payment/success?orderId=${order._id}`,
      cancel_url: `${process.env.CLIENT_URL}/payment/cancel?orderId=${order._id}`,
      metadata: {
        orderId: order._id.toString(),
        userId: req.user._id.toString()
      }
    });

    res.json({ url: session.url });

  } catch (err) {
    console.error("STRIPE SESSION ERROR:", err);
    res.status(500).json({
      message: "Stripe session creation failed",
      error: err.message
    });
  }
});

export default router;
