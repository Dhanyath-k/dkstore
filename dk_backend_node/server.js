const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const connectDB = require("./config/db");

const app = express();

// Trust reverse proxy headers (e.g. Render) so req.protocol reflects https
app.set("trust proxy", 1);

// Ensure uploads directory exists on ephemeral/fresh containers
const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// MIDDLEWARE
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

const allowedOrigins = new Set([...defaultOrigins, ...envOrigins]);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      const normalizedOrigin = origin.replace(/\/+$/, "");
      if (allowedOrigins.has(normalizedOrigin) || envOrigins.includes("*")) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// IMAGE FOLDER ACCESS
app.use("/uploads", express.static(uploadsDir));

// HEALTH CHECK
app.get("/", (req, res) => {
  res.json({ status: "ok", service: "dk-store-backend" });
});

// ROUTES
app.use("/", require("./routes/auth"));
app.use("/", require("./routes/order"));
app.use("/", require("./routes/customorder"));
app.use("/", require("./routes/product"));
app.use("/", require("./routes/admin"));

// CONNECT DATABASE
connectDB();

// SERVER START
const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running on port ${PORT}`);
});