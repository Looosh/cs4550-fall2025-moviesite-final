const User = require("../models/User");

// Return currently logged-in user's profile
async function getCurrentUser(req, res) {
  try {
    const user = await User.findById(req.user.id).select("username role createdAt");

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({
      id: req.user.id,
      username: user.username,
      role: user.role,
      createdAt: user.createdAt,
    });
  } catch (err) {
    console.error("getCurrentUser error:", err);
    res.status(500).json({ message: "Server error" });
  }
}

// Return public profile for any user by ID
async function getUserById(req, res) {
  try {
    const { id } = req.params;
    const user = await User.findById(id).select("username role createdAt");

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({
      id: user._id,
      username: user.username,
      role: user.role,
      createdAt: user.createdAt
    });
  } catch (err) {
    console.error("getUserById error:", err);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = { getCurrentUser, getUserById };
