const express = require("express");
const bcrypt = require("bcryptjs");
const router = express.Router();

const User = require("../models/users");

// REGISTER
router.post("/register", async (req, res) => {
  const { name, mobile, address, password } = req.body;

  if (!name || !mobile || !address || !password) {
    return res.send("All fields required");
  }

  try {
    const existing = await User.findOne({ mobile });

    if (existing) {
      return res.send("User already registered");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      mobile,
      address,
      password: hashedPassword
    });

    await user.save();

    res.send("success");
  } catch (err) {
    res.send("error");
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  const { mobile, password } = req.body;

  if (!mobile || !password) {
    return res.json({ status: "error" });
  }

  try {
    const user = await User.findOne({ mobile });

    if (!user) {
      return res.json({ status: "error" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (isMatch) {
      res.json({
        status: "success",
        id: user._id,
        name: user.name,
        mobile: user.mobile,
        address: user.address
      });
    } else {
      res.json({ status: "error" });
    }

  } catch (err) {
    res.json({ status: "error" });
  }
});

module.exports = router;