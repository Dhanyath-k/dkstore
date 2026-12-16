const mongoose = require("mongoose");

const ratingSchema = new mongoose.Schema({
  product: String,
  userId: String,
  userName: String,
  rating: Number,
  review: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("ratings", ratingSchema);