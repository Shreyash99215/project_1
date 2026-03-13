const mongoose = require("mongoose");

const practiceSchema = new mongoose.Schema({
  players: {
    type: [String],
    required: true,
  },
  subject: {
    type: String,
    required: true,
  },
  difficulty: {
    type: String,
    required: true,
  },
  score: {
    type: Number,
    required: true,
  },
  totalQuestions: {
    type: Number,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Practice", practiceSchema);
