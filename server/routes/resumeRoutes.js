const express = require("express");
const router = express.Router();

const {
  uploadResume,
  getMyResumes
} = require("../controllers/resumeController");

const { protect } = require("../middleware/authMiddleware");

const upload = require("../middleware/uploadMiddleware");

// Upload Resume
router.post(
  "/upload",
  protect,
  upload.single("resume"),
  uploadResume
);

// Get My Resumes
router.get(
  "/my",
  protect,
  getMyResumes
);

module.exports = router;