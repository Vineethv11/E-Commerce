import express from "express";
import Order from "../models/Order.js";
import { verifyToken, verifyAdmin } from "../middleware/auth.js";
import Product from "../models/Product.js";
const router = express.Router();

// USER ORDERS
router.get("/my-orders", verifyToken, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADMIN – ALL ORDERS
router.get("/all", verifyToken, verifyAdmin, async (req, res) => {
  try {
    const orders = await Order.find().populate("user");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

const updateInventory = async (items) => {
  for (let item of items) {
    await Product.findByIdAndUpdate(
      item.product,
      { $inc: { stock: -item.quantity } }
    );
  }
};

// CREATE ORDER
router.post("/create", verifyToken, async (req, res) => {
  try {
    const { shippingAddress, paymentMethod } = req.body;

    // 1. Get User's Cart
    const Cart = (await import("../models/Cart.js")).default;
    const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // 2. Create Order
    const order = new Order({
      user: req.user._id,
      items: cart.items.map(item => ({
        product: item.product._id,
        quantity: item.quantity,
        price: item.price
      })),
      shippingAddress,
      paymentMethod,
      totalAmount: cart.totalPrice
    });

    await order.save();

    // 3. Update Inventory
    await updateInventory(order.items);

    // 4. Clear Cart
    cart.items = [];
    cart.totalPrice = 0;
    await cart.save();

    res.status(201).json({ message: "Order placed successfully", order });
  } catch (error) {
    console.error("Order Create Error:", error);
    res.status(500).json({ message: error.message });
  }
});

router.get("/my", verifyToken, async (req, res) => {
  const orders = await Order.find({ user: req.user._id }) // Changed buyer to user as per model
    .populate("items.product");

  res.json(orders);
});


export default router;
