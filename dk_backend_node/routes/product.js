const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { put, del } = require("@vercel/blob");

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

const getBaseUrl = (req) =>
  (process.env.BACKEND_URL || `${req.protocol}://${req.get("host")}`).replace(
    /\/+$/,
    ""
  );

// Use memory storage for serverless compatibility (Vercel Blob in prod, disk fallback locally)
const upload = multer({ storage: multer.memoryStorage() });

const saveProductImage = async (file, req) => {
  const filename = `${Date.now()}${path.extname(file.originalname)}`;

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const blob = await put(`products/${filename}`, file.buffer, {
      access: "public",
      contentType: file.mimetype
    });
    return blob.url;
  }

  if (process.env.VERCEL) {
    throw new Error(
      "BLOB_READ_WRITE_TOKEN is required for persistent image uploads on Vercel"
    );
  }

  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }

  fs.writeFileSync(path.join(uploadsDir, filename), file.buffer);
  return `${getBaseUrl(req)}/uploads/${filename}`;
};

const deleteProductImage = async (imgUrl) => {
  if (!imgUrl) return;

  if (
    imgUrl.includes(".blob.vercel-storage.com") &&
    process.env.BLOB_READ_WRITE_TOKEN
  ) {
    await del(imgUrl);
    return;
  }

  if (imgUrl.includes("/uploads/") && !process.env.VERCEL) {
    const fileName = imgUrl.split("/uploads/")[1];
    const filePath = path.join(uploadsDir, fileName);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
};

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

      const img = req.file ? await saveProductImage(req.file, req) : "";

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
      res.json({ status: "error", message: err.message });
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
        updateData.img = await saveProductImage(req.file, req);

        if (oldProduct && oldProduct.img) {
          await deleteProductImage(oldProduct.img);
        }
      }

      await Product.findByIdAndUpdate(id, updateData);

      res.json({ status: "success" });
    } catch (err) {
      console.log(err);
      res.json({ status: "error", message: err.message });
    }
  }
);

// DELETE PRODUCT + DELETE IMAGE FILE
router.post("/admin/delete-product", verifyAdmin, async (req, res) => {
  try {
    const product = await Product.findById(req.body.id);

    if (product && product.img) {
      await deleteProductImage(product.img);
    }

    await Product.findByIdAndDelete(req.body.id);

    res.json({ status: "success" });
  } catch (err) {
    console.log(err);
    res.json({ status: "error" });
  }
});

module.exports = router;
