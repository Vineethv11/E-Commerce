import express from "express";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

/**
 * Helper to recalculate cart totals
 * Ensures all items have a price and handles legacy items
 */
const recalculateCart = async (cart) => {
  let total = 0;
  for (let item of cart.items) {
    // 1. If price is missing or NaN, try to fetch it from Product model
    if (!item.price || isNaN(item.price)) {
      const product = await Product.findById(item.product);
      if (product) {
        item.price = product.price || 0;
      } else {
        item.price = 0;
      }
    }

    // 2. Ensure price and quantity are valid numbers
    const price = Number(item.price) || 0;
    const qty = Number(item.quantity) || 0;

    item.price = price;
    item.quantity = qty;

    total += price * qty;
  }

  cart.totalPrice = total;
  return cart;
};

// GET CART
router.get("/", verifyToken, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");
    if (!cart) return res.json({ items: [], totalPrice: 0 });

    // Ensure totals are correct even on GET
    await recalculateCart(cart);
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: "Error fetching cart", error: err.message });
  }
});

// ADD TO CART
router.post("/add", verifyToken, async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    if (!productId) {
      return res.status(400).json({ message: "Product ID is required" });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [], totalPrice: 0 });
    }

    const index = cart.items.findIndex(i => i.product && i.product.toString() === productId);

    if (index > -1) {
      cart.items[index].quantity += quantity;
      cart.items[index].price = product.price;
    } else {
      cart.items.push({
        product: productId,
        quantity,
        price: product.price
      });
    }

    await recalculateCart(cart);
    await cart.save();
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: "Error adding to cart", error: err.message });
  }
});

// UPDATE QUANTITY
router.put("/update/:productId", verifyToken, async (req, res) => {
  try {
    const { quantity } = req.body;
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const index = cart.items.findIndex(i => i.product.toString() === productId);
    if (index === -1) return res.status(404).json({ message: "Item not in cart" });

    cart.items[index].quantity = quantity;

    await recalculateCart(cart);
    await cart.save();
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: "Error updating cart", error: err.message });
  }
});

// REMOVE FROM CART
router.delete("/remove/:productId", verifyToken, async (req, res) => {
  try {
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter(i => i.product.toString() !== productId);

    await recalculateCart(cart);
    await cart.save();
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: "Error removing item", error: err.message });
  }
});

// CLEAR CART
router.delete("/clear", verifyToken, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (cart) {
      cart.items = [];
      cart.totalPrice = 0;
      await cart.save();
    }
    res.json({ message: "Cart cleared", items: [], totalPrice: 0 });
  } catch (err) {
    res.status(500).json({ message: "Error clearing cart", error: err.message });
  }
});

export default router;
