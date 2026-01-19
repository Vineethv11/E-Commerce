import express from "express";
import mongoose from "mongoose";
import Category from "../models/Category.js";
import jwt from "jsonwebtoken";
import { verifyToken, verifyAdmin } from "../middleware/auth.js";

const router = express.Router();

// use centralized auth middleware

router.get("/", async (req, res) => res.json(await Category.find({ isActive: true })));

router.post("/add", verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { name, image, parent } = req.body;
    const slug = name.toLowerCase().replace(/ /g, "-");
    await new Category({ name, slug, image, parent: parent || null }).save();
    res.status(201).json({ message: "Category added" });
  } catch (err) {
    res.status(500).json({ message: "Add error", error: err });
  }
});

export default router;
