const express = require("express");
const router = express.Router();
const Practice = require("../models/practice");

// Save Practice Result
router.post("/save", async (req, res) => {
  try {
    const newPractice = new Practice(req.body);
    await newPractice.save();

    res.status(201).json({
      message: "Practice saved successfully ✅",
      data: newPractice,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error saving practice ❌",
      error,
    });
  }
});

// Get All Practice Records
router.get("/all", async (req, res) => {
  try {
    const practices = await Practice.find().sort({ date: -1 });
    res.json(practices);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching practices ❌",
      error,
    });
  }
});

module.exports = router;
