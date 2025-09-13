const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminmiddleware");

const router = express.Router();

router.get("/", authMiddleware, adminMiddleware, (req, res) => {
  // const {userId, username, role} = req.userInfo;

  res.json({
    message: "admin homepage launched!",
    success: true,
  });
});

module.exports = router;
