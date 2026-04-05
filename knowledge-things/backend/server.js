const express = require("express");
const practiceRoutes = require("./routes/practiceRoutes");
const gameResultsRoutes = require("./routes/gameResultsRoutes");
const mongoose = require("mongoose");
const cors = require("cors");
const aiRoutes = require("./routes/aiRoutes");
const authRoutes = require("./routes/authRoutes");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/ai", aiRoutes);
app.use("/api/practice", practiceRoutes);
app.use("/api/game-results", gameResultsRoutes);
app.use("/api/auth",authRoutes);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log("MongoDB Connection Error ❌", err));

app.get("/", (req, res) => {
  res.send("KnowledgeThings Backend Running 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
