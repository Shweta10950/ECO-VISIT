const express = require("express");
const {
  getMyProfile,
  getAdminDashboard,
} = require("../controllers/userController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/me", protect, getMyProfile);
router.get("/admin", protect, adminOnly, getAdminDashboard);

module.exports = router;