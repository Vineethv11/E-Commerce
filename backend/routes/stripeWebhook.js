import express from "express";
import Stripe from "stripe";
import Order from "../models/Order.js";
import Payment from "../models/Payment.js";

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

router.post(
  "/webhook",
  express.raw({ type: "application/json" }),
  async (req, res) => {
    const stripeInstance = getStripe();

    const sig = req.headers["stripe-signature"];

    let event;
    try {
      event = stripeInstance.webhooks.constructEvent(
        req.body,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET
      );
    } catch (err) {
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      const orderId = session.metadata.orderId;

      await Payment.create({
        order: orderId,
        transactionId: session.id,
        provider: "stripe",
        amount: session.amount_total / 100,
        status: "Success"
      });

      await Order.findByIdAndUpdate(orderId, {
        paymentStatus: "Paid",
        orderStatus: "Processing"
      });
    }

    res.json({ received: true });
  }
);

export default router;
