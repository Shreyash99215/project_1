const mongoose = require("mongoose");

const gameResultSchema = new mongoose.Schema({
  players: [
    {
      name: String,
      score: Number,
    },
  ],
  totalQuestions: Number,
  subject: String,
  difficulty: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("GameResult", gameResultSchema);
