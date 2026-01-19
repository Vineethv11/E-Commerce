import mongoose from "mongoose";

const InventoryLogSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true
    },

    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Buyer",
      required: true // should be an admin user
    },

    change: {
      type: Number,
      required: true
      // + value means stock added, - value means stock reduced
    },

    reason: {
      type: String,
      trim: true,
      default: "Stock updated by admin"
      // Example: "New shipment arrived", "Damaged items removed"
    },

    previousStock: {
      type: Number,
      required: true,
      min: 0
    },

    newStock: {
      type: Number,
      required: true,
      min: 0
    }
  },
  { timestamps: true }
);

export default mongoose.model("InventoryLog", InventoryLogSchema);
