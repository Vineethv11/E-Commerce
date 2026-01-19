import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

/* ================= PATH FIX (ESM) ================= */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* ================= ENV ================= */
dotenv.config({ path: path.join(__dirname, ".env") });


const app = express();
const PORT = process.env.PORT || 3000;

/* ================= STRIPE WEBHOOK (RAW BODY) ================= */
/* ⚠️ MUST be BEFORE express.json() */
app.use(
  "/api/stripe/webhook",
  express.raw({ type: "application/json" })
);

/* ================= MIDDLEWARE ================= */
app.use(express.json());

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true
  })
);

/* ================= DATABASE ================= */
if (!process.env.MONGO_URI) {
  console.error("❌ MONGO_URI missing in .env");
  process.exit(1);
}

mongoose.set("strictQuery", false);
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => {
    console.error("❌ MongoDB Error:", err.message);
    process.exit(1);
  });

/* ================= ROUTES ================= */
import authRoutes from "./routes/authRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import brandRoutes from "./routes/brandRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import inventoryRoutes from "./routes/inventoryRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import wishlistRoutes from "./routes/wishlistRoutes.js";
import stripeRoutes from "./routes/stripeRoutes.js";
import stripeWebhook from "./routes/stripeWebhook.js";

/* ================= USE ROUTES ================= */
app.use("/api/auth", authRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/brand", brandRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/wishlist", wishlistRoutes);

/* ✅ STRIPE */
app.use("/api/stripe", stripeRoutes);
app.use("/api/stripe/webhook", stripeWebhook);

/* ================= ROOT ================= */
app.get("/", (req, res) => {
  res.send("🚀 GadgetWave Backend is running successfully");
});

/* ================= ERROR HANDLER ================= */
app.use((err, req, res, next) => {
  console.error("💥 Global Error Handler:", err);
  res.status(500).json({
    message: "Internal Server Error",
    error: err.message
  });
});

/* ================= START SERVER ================= */
app.listen(PORT, () => {
  console.log(`🔥 Server running at http://localhost:${PORT}`);
});
