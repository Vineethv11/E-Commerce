import express from "express";
import Brand from "../models/Brand.js";
import jwt from "jsonwebtoken";
import { verifyToken, verifyAdmin } from "../middleware/auth.js";

const router = express.Router();

// use centralized auth middleware

router.get("/", async (req, res) => res.json(await Brand.find({ isActive: true })));

router.post("/add", verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { name, logo, description } = req.body;
    const slug = name.toLowerCase().replace(/ /g, "-");
    await new Brand({ name, slug, logo, description }).save();
    res.status(201).json({ message: "Brand added" });
  } catch (err) {
    res.status(500).json({ message: "Add error", error: err });
  }
});

export default router;
