const express = require("express");
const router = express.Router();
const GameResult = require("../models/GameResult");

// Save Game Result
router.post("/save", async (req, res) => {
  try {
    const newResult = new GameResult(req.body);
    await newResult.save();
    res.status(201).json({ message: "Game result saved successfully" });
  } catch (error) {
    res.status(500).json({ error: "Error saving game result" });
  }
});

// Get All Results
router.get("/history", async (req, res) => {
  try {
    const results = await GameResult.find().sort({ createdAt: -1 });
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: "Error fetching history" });
  }
});

module.exports = router;
