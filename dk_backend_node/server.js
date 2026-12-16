const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// IMAGE FOLDER ACCESS
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ROUTES
app.use("/", require("./routes/auth"));
app.use("/", require("./routes/order"));
app.use("/", require("./routes/customorder"));
app.use("/", require("./routes/product"));
app.use("/", require("./routes/admin"));

// CONNECT DATABASE
connectDB();

// SERVER START
app.listen(5000, () => {
  console.log("🚀 Server running at http://localhost:5000");
});