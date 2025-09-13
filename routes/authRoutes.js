const express = require("express");
const {
  registerUser,
  loginUser,
  changePassword,
} = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/sign-up", registerUser);
router.post("/sign-in", loginUser);
router.post("/change-password",authMiddleware, changePassword);

module.exports = router;
