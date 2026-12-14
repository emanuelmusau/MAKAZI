require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const propertyRoutes = require("./routes/propertyRoutes");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 5000;

if (
  !process.env.ACCESS_TOKEN_SECRET ||
  process.env.ACCESS_TOKEN_SECRET.length < 32
) {
  throw new Error("ACCESS_TOKEN_SECRET must be at least 32 characters");
}
if (
  !process.env.REFRESH_TOKEN_SECRET ||
  process.env.REFRESH_TOKEN_SECRET.length < 32
) {
  throw new Error("REFRESH_TOKEN_SECRET must be at least 32 characters");
}

// Middleware
const allowedOrigins = (
  process.env.FRONTEND_URL ||
  "http://localhost:5173,https://makazi.app"
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  }),
);
app.use(helmet());
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: false, limit: "10kb" }));
app.use(cookieParser());

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 50,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { success: false, message: "Too many requests. Try again later." },
});
app.use("/api/auth", authLimiter);

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  const ready = mongoose.connection.readyState === 1;
  res.status(ready ? 200 : 503).json({
    success: ready,
    message: "Makazi Backend is running",
    database: ready ? "connected" : "disconnected",
    timestamp: new Date().toISOString(),
  });
});

// Auth routes
app.use("/api/auth", authRoutes);
app.use("/api/properties", propertyRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint not found",
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error("Error:", error.message);

  res.status(error.status || 500).json({
    success: false,
    message: error.message || "Internal server error",
  });
});

// Start only after the database is ready.
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Startup failed:", error.message);
    process.exit(1);
  });
