const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const Product = require("../models/product");

// ADMIN CHECK
const verifyAdmin = (req, res, next) => {
  const token = req.headers.authorization;

  if (token === "admin-token-123") {
    next();
  } else {
    res.json({ status: "error", message: "Unauthorized admin" });
  }
};

const uploadsDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const getBaseUrl = (req) =>
  (process.env.BACKEND_URL || `${req.protocol}://${req.get("host")}`).replace(
    /\/+$/,
    ""
  );

// IMAGE STORAGE
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// GET ALL PRODUCTS
router.get("/products", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json({ status: "success", products });
  } catch (err) {
    res.json({ status: "error" });
  }
});

// ADD PRODUCT WITH IMAGE
router.post(
  "/admin/add-product",
  verifyAdmin,
  upload.single("image"),
  async (req, res) => {
    try {
      const { name, category, price, material, quality, stock } = req.body;

      const img = req.file
        ? `${getBaseUrl(req)}/uploads/${req.file.filename}`
        : "";

      const product = new Product({
        name,
        category,
        price,
        img,
        material,
        quality,
        stock: Number(stock || 0)
      });

      await product.save();

      res.json({ status: "success" });
    } catch (err) {
      console.log(err);
      res.json({ status: "error" });
    }
  }
);

// UPDATE PRODUCT WITH OPTIONAL IMAGE
router.post(
  "/admin/update-product",
  verifyAdmin,
  upload.single("image"),
  async (req, res) => {
    try {
      const { id, name, category, price, material, quality, stock } = req.body;

      const oldProduct = await Product.findById(id);

      const updateData = {
        name,
        category,
        price,
        material,
        quality,
        stock: Number(stock || 0)
      };

      if (req.file) {
        updateData.img = `${getBaseUrl(req)}/uploads/${req.file.filename}`;

        if (oldProduct && oldProduct.img && oldProduct.img.includes("/uploads/")) {
          const oldFileName = oldProduct.img.split("/uploads/")[1];
          const oldPath = path.join(__dirname, "../uploads", oldFileName);

          if (fs.existsSync(oldPath)) {
            fs.unlinkSync(oldPath);
          }
        }
      }

      await Product.findByIdAndUpdate(id, updateData);

      res.json({ status: "success" });
    } catch (err) {
      console.log(err);
      res.json({ status: "error" });
    }
  }
);

// DELETE PRODUCT + DELETE IMAGE FILE
router.post("/admin/delete-product", verifyAdmin, async (req, res) => {
  try {
    const product = await Product.findById(req.body.id);

    if (product && product.img && product.img.includes("/uploads/")) {
      const fileName = product.img.split("/uploads/")[1];
      const filePath = path.join(__dirname, "../uploads", fileName);

      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await Product.findByIdAndDelete(req.body.id);

    res.json({ status: "success" });
  } catch (err) {
    console.log(err);
    res.json({ status: "error" });
  }
});

module.exports = router;