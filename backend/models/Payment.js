import mongoose from "mongoose";

const PaymentSchema = new mongoose.Schema(
    {
        order: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Order",
            required: true
        },
        transactionId: {
            type: String,
            required: true,
            unique: true
        },
        provider: {
            type: String, // e.g., "Razorpay", "PayPal"
            required: true
        },
        amount: {
            type: Number,
            required: true,
            min: 0
        },
        status: {
            type: String, // e.g., "Pending", "Success", "Failed"
            default: "Pending"
        }
    },
    { timestamps: true }
);

export default mongoose.model("Payment", PaymentSchema);
