const express = require("express");
const router = express.Router();

const CustomOrder = require("../models/customOrder");

// SUBMIT CUSTOM ORDER
router.post("/custom-order", async (req, res) => {
  const { userId, idol, size, material, budget, description, mobile } = req.body;

  try {
    await CustomOrder.create({
      userId,
      idol,
      size,
      material,
      budget,
      description,
      mobile
    });

    res.json({ status: "success" });
  } catch (err) {
    console.log(err);
    res.json({ status: "error" });
  }
});

// GET ALL CUSTOM ORDERS - ADMIN
router.get("/admin/custom-orders", async (req, res) => {
  try {
    const orders = await CustomOrder.find().sort({ createdAt: -1 });
    res.json({ status: "success", orders });
  } catch (err) {
    console.log(err);
    res.json({ status: "error" });
  }
});

module.exports = router;