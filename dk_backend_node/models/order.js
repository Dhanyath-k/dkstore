const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: String,
  product: String,
  size: String,
  price: Number,
  quantity: Number,
  note: String,

  // ⭐ ADD THIS
  status: {
    type: String,
    default: "Order Placed"
  },

  userRating: Number,
  review: String,
  reviewedBy: String,

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("orders", orderSchema);