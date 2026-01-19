import mongoose from "mongoose";

const BuyerSchema = new mongoose.Schema(
  {
    name: { type: String, default: "User", trim: true },

    email: {
      type: String,
      unique: true,
      required: true,
      trim: true
    },

    password: {
      type: String,
      required: true
    },

    phone: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    role: {
      type: String,
      enum: ["buyer", "admin"],
      default: "buyer"
    },

    otp: String,
    otpExpires: Date,

    isBlocked: {
      type: Boolean,
      default: false
    },

    wishlist: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product"
      }
    ]
  },
  { timestamps: true }
);

export default mongoose.model("Buyer", BuyerSchema);
