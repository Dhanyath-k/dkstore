const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const connectDB = require("./config/db");

const app = express();

// Trust reverse proxy headers (e.g. Vercel) so req.protocol reflects https
app.set("trust proxy", 1);

// Normalize /api prefix so both /api/<route> (Vercel) and /<route> (local) work
app.use((req, res, next) => {
  if (req.url === "/api" || req.url.startsWith("/api?")) {
    req.url = "/" + req.url.slice(4);
  } else if (req.url.startsWith("/api/")) {
    req.url = req.url.slice(4);
  }
  next();
});

// CORS configuration
const defaultOrigins = [
  "http://localhost:5173",
  "http://localhost:4173",
  "http://localhost:3000",
  "http://127.0.0.1:5173",
  "http://127.0.0.1:4173"
];

const envOrigins = (process.env.FRONTEND_URL || "")
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean);

if (process.env.VERCEL_URL) {
  envOrigins.push(`https://${process.env.VERCEL_URL}`);
}
if (process.env.VERCEL_BRANCH_URL) {
  envOrigins.push(`https://${process.env.VERCEL_BRANCH_URL}`);
}
if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
  envOrigins.push(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
}

const allowedOrigins = new Set([...defaultOrigins, ...envOrigins]);

app.use((req, res, next) => {
  const host = (req.get("x-forwarded-host") || req.get("host") || "").split(",")[0].trim();
  const sameOrigin = host ? `${req.protocol}://${host}` : null;

  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      const normalizedOrigin = origin.replace(/\/+$/, "");
      if (
        (sameOrigin && normalizedOrigin === sameOrigin) ||
        allowedOrigins.has(normalizedOrigin) ||
        envOrigins.includes("*")
      ) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })(req, res, next);
});
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Local image folder access (non-serverless local development)
if (!process.env.VERCEL) {
  const uploadsDir = path.join(__dirname, "uploads");
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
  app.use("/uploads", express.static(uploadsDir));
}

// HEALTH CHECK
app.get("/", (req, res) => {
  res.json({ status: "ok", service: "dk-store-backend" });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "dk-store-backend" });
});

// Ensure MongoDB connection is ready before handling API routes
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    res.status(500).json({ status: "error", message: "Database connection failed" });
  }
});

// ROUTES
app.use("/", require("./routes/auth"));
app.use("/", require("./routes/order"));
app.use("/", require("./routes/customorder"));
app.use("/", require("./routes/product"));
app.use("/", require("./routes/admin"));

// Start HTTP server only when run directly (local development)
if (require.main === module) {
  connectDB().catch(() => {});
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
}

module.exports = app;
