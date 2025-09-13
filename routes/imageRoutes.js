const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminmiddleware");
const uploadMiddleware = require("../middleware/uploadMiddleware");
const {
  imageUpload,
  fetchImages,
  deleteImageController,
} = require("../controllers/imageController");

const router = express.Router();

router.post(
  "/upload",
  authMiddleware,
  adminMiddleware,
  uploadMiddleware.single("image"),
  imageUpload
);

router.get("/", authMiddleware, fetchImages);
router.delete(
  "/delete/:id",
  authMiddleware,
  adminMiddleware,
  deleteImageController
);
module.exports = router;
