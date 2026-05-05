const Report = require("../models/Report");
const User = require("../models/User");

// CREATE REPORT
const createReport = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);
    console.log("USER:", req.user);

    const { description, latitude, longitude, address } = req.body;

    // check image
    if (!req.file) {
      return res.status(400).json({
        message: "Image is required",
      });
    }

    // check location
    if (!latitude || !longitude) {
      return res.status(400).json({
        message: "Latitude and longitude are required",
      });
    }

    const report = await Report.create({
      user: req.user._id,
      image: `/uploads/${req.file.filename}`,
      description,
      latitude: Number(latitude),
      longitude: Number(longitude),
      address,
      status: "Pending",
    });

    res.status(201).json({
      message: "Report submitted successfully",
      report,
    });
  } catch (error) {
    console.error("CREATE REPORT ERROR:", error);

    res.status(500).json({
      message: "Server error while creating report",
      error: error.message,
    });
  }
};

// GET MY REPORTS
const getMyReports = async (req, res) => {
  try {
    const reports = await Report.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      reports,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching reports",
    });
  }
};

// GET ALL REPORTS (ADMIN)
const getAllReports = async (req, res) => {
  try {
    const reports = await Report.find()
      .populate("user", "name email phone")
      .sort({ createdAt: -1 });

    res.status(200).json({
      reports,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching all reports",
    });
  }
};

// UPDATE STATUS (ADMIN)
const updateReportStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const report = await Report.findById(req.params.id);

    if (!report) {
      return res.status(404).json({
        message: "Report not found",
      });
    }

    // 🔥 Reward logic
    if (status === "Resolved" && !report.rewardGiven) {
      const user = await User.findById(report.user);

      if (!user) {
        return res.status(404).json({
          message: "User not found",
        });
      }

      console.log("Giving reward to:", user.email);

      user.rewardPoints += 10; // 👈 reward points
      await user.save();

      report.rewardGiven = true;
    }

    report.status = status;
    await report.save();

    res.status(200).json({
      message: "Status updated",
      report,
    });
  } catch (error) {
    console.error("ERROR:", error);
    res.status(500).json({
      message: "Error updating report",
      error: error.message,
    });
  }
};

const deleteMyReport = async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);

    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    if (report.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can delete only your own report" });
    }

    if (report.status === "Resolved") {
      return res.status(400).json({ message: "Resolved report cannot be deleted" });
    }

    await report.deleteOne();

    res.status(200).json({ message: "Report deleted successfully" });
  } catch (error) {
    res.status(500).json({
      message: "Server error while deleting report",
      error: error.message,
    });
  }
};

module.exports = {
  createReport,
  getMyReports,
  getAllReports,
  deleteMyReport,
  updateReportStatus,
};