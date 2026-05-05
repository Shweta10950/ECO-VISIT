const getMyProfile = async (req, res) => {
  try {
    res.status(200).json({
      message: "Profile fetched successfully",
      user: req.user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error while fetching profile",
      error: error.message,
    });
  }
};

const getAdminDashboard = async (req, res) => {
  try {
    res.status(200).json({
      message: "Welcome Admin",
      admin: req.user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error while loading admin dashboard",
      error: error.message,
    });
  }
};

module.exports = {
  getMyProfile,
  getAdminDashboard,
};