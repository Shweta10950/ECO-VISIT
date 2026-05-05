const express = require("express");
const {
  createReport,
  getMyReports,
  getAllReports,
  updateReportStatus,
  deleteMyReport,
} = require("../controllers/reportController");
const { protect, adminOnly } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

router.post("/", protect, upload.single("image"), createReport);
router.get("/my", protect, getMyReports);
router.delete("/:id", protect, deleteMyReport);
router.get("/", protect, adminOnly, getAllReports);
router.put("/:id", protect, adminOnly, updateReportStatus);


module.exports = router;