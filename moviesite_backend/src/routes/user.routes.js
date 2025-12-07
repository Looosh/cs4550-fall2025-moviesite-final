const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth.middleware");
const { getCurrentUser, getUserById } = require("../controllers/user.controller");

// Get my own profile (requires login)
router.get("/me", authMiddleware, getCurrentUser);

// Get public user profile by ID (no login required)
router.get("/:id", getUserById);

module.exports = router;
