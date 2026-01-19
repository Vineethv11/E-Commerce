import express from "express";

const router = express.Router();

// Placeholder message routes
router.get("/", (req, res) => {
  res.send("Message routes placeholder");
});

export default router;
