const express = require("express");
const bcrypt = require("bcryptjs");
const router = express.Router();

const ADMIN_PASSWORD_HASH =
  process.env.ADMIN_PASSWORD_HASH ||
  "$2b$10$T7r0jeJr9tIRKgeRZ2AiwOtadtUgucvOdl4dp7P0aJ6wMbU9Yo6Sq";

router.post("/admin/login", async (req, res) => {
  const { password } = req.body;

  if (!password) {
    return res.json({
      status: "error",
      message: "Wrong password"
    });
  }

  try {
    const isMatch = await bcrypt.compare(String(password), ADMIN_PASSWORD_HASH);

    if (isMatch) {
      return res.json({
        status: "success",
        token: "admin-token-123"
      });
    }

    return res.json({
      status: "error",
      message: "Wrong password"
    });
  } catch (err) {
    return res.json({
      status: "error",
      message: "Wrong password"
    });
  }
});

module.exports = router;
