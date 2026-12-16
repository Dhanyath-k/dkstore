const mongoose = require("mongoose");

const customOrderSchema = new mongoose.Schema({
  userId: String,
  idol: String,
  size: String,
  material: String,
  budget: String,
  description: String,
  mobile: String,

  status: {
    type: String,
    default: "New"   // 👈 FIXED
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("customorders", customOrderSchema);