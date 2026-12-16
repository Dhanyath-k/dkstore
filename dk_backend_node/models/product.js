const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  price: Number,
  img: String,
  material: String,
  quality: String,

  stock: {
    type: Number,
    default: 10
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("products", productSchema);