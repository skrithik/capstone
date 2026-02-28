require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const authRoutes = require("./routes/authRoutes");

const app = express();

/* ===============================
   SECURITY MIDDLEWARE
================================= */
app.use(helmet());
app.use(cors());
app.use(express.json());

/* ===============================
   RATE LIMITING (Auth specific)
================================= */
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // 10 requests per 15 min
  message: "Too many authentication attempts. Try again later."
});

app.use("/api/auth", authLimiter);

/* ===============================
   ROUTES
================================= */
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Backend + Mongo Connected 🚀");
});

/* ===============================
   DATABASE CONNECTION
================================= */
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ Mongo Error:", err));

/* ===============================
   START SERVER
================================= */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});