import mongoose from "mongoose";

const CartSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "Buyer", required: true },

    items: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
        quantity: { type: Number, default: 1, min: 1 },
        price: { type: Number, required: true, min: 0 } // price at time of adding to cart
      }
    ],

    totalPrice: { type: Number, required: true, min: 0 }
  },
  { timestamps: true }
);

export default mongoose.model("Cart", CartSchema);
