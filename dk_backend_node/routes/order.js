const express = require("express");
const router = express.Router();

const orderController = require("../controllers/orderController");
const Order = require("../models/order");
const CustomOrder = require("../models/customOrder");

// NORMAL ORDER ROUTES
router.post("/place-order", orderController.placeOrder);
router.get("/get-orders/:userId", orderController.getOrders);
router.post("/submit-review", orderController.submitReview);
router.get("/reviews/:product", orderController.getReviews);
router.get("/product-stats/:product", orderController.getProductStats);

// GET ALL ORDERS - ADMIN
router.get("/admin/all-orders", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json({ status: "success", orders });
  } catch (err) {
    console.log(err);
    res.json({ status: "error" });
  }
});

// GET ALL USERS - ADMIN
router.get("/admin/users", async (req, res) => {
  try {
    const User = require("../models/users");
    const users = await User.find().select("-password");
    res.json({ status: "success", users });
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

// UPDATE ORDER STATUS - ADMIN
router.post("/admin/update-order-status", async (req, res) => {
  const { orderId, status } = req.body;

  try {
    const order = await Order.findById(orderId);

    if (!order) {
      return res.json({ status: "error", message: "Order not found" });
    }

    order.status = status;
    await order.save();

    res.json({ status: "success" });
  } catch (err) {
    console.log(err);
    res.json({ status: "error" });
  }
});

// UPDATE CUSTOM ORDER STATUS - ADMIN
router.post(
  "/admin/update-custom-order-status",
  orderController.updateCustomOrderStatus
);

module.exports = router;