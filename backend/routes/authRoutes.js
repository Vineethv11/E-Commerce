import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Buyer from "../models/Buyer.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    const exists = await Buyer.findOne({ email });
    if (exists) return res.status(400).json({ message: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await Buyer.create({
      name,
      email,
      password: hashedPassword,
      phone
    });

    res.status(201).json({ message: "Registered successfully" });
  } catch (err) {
    console.error("Register error:", err.message);
    res.status(500).json({ message: err.message || "Register error" });
  }
});

// LOGIN + JWT
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await Buyer.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    // 🔐 JWT CREATED HERE
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    res.status(500).json({ message: "Login error", err });
  }
});
router.put("/profile", verifyToken, async (req, res) => {
  const { name, phone } = req.body;

  const user = await Buyer.findByIdAndUpdate(
    req.user._id,
    { name, phone },
    { new: true }
  ).select("-password");

  res.json({ user });
});

export default router;
