import express from "express";
import Product from "../models/Product.js";
import InventoryLog from "../models/InventoryLog.js";
import mongoose from "mongoose";

const router = express.Router();

// Update product stock and create inventory log
router.put("/stock/:productId", async (req, res) => {
  try {
    const { productId } = req.params;
    const { stockChange, reason, adminId } = req.body;

    if (!mongoose.Types.ObjectId.isValid(productId))
      return res.status(400).json({ message: "Invalid Product ID" });

    const product = await Product.findById(productId);
    if (!product)
      return res.status(404).json({ message: "Product not found" });

    const previousStock = product.stock;
    const newStock = previousStock + stockChange;

    if (newStock < 0)
      return res.status(400).json({ message: "Stock cannot be negative" });

    // Update stock
    product.stock = newStock;
    await product.save();

    // Save log
    const log = new InventoryLog({
      product: product._id,
      updatedBy: adminId,
      change: stockChange,
      reason: reason || "Stock updated",
      previousStock,
      newStock
    });

    await log.save();

    res.status(200).json({
      message: "Stock updated successfully",
      product,
      log
    });

  } catch (error) {
    res.status(500).json({ message: "Stock update error", error });
  }
});

export default router;
