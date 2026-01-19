import mongoose from "mongoose";

const CouponSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true
    },

    discount: {
      type: Number,
      required: true,
      min: 1
      // You can treat this as percentage (e.g., 10 = 10% OFF)
      // or fixed amount based on your business logic
    },

    minAmount: {
      type: Number,
      default: 0,
      min: 0
      // Minimum cart/order value needed to apply coupon
    },

    expiry: {
      type: Date,
      required: true
      // Coupon expiration date
    },

    isActive: {
      type: Boolean,
      default: true
      // Admin can enable/disable coupons
    },

    usedBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Buyer"
        // Optional: Track which users have used this coupon
      }
    ]
  },
  { timestamps: true }
);

export default mongoose.model("Coupon", CouponSchema);
