const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth.middleware");
const {
  createReview,
  getReviewsByMovie,
  getReviewsByUser
} = require("../controllers/review.controller");

// Create a review for a movie
router.post("/:movieId", authMiddleware, createReview);

// Get all reviews for a movie
router.get("/movie/:movieId", getReviewsByMovie);

// Get all reviews by a user
router.get("/user/:userId", getReviewsByUser);

module.exports = router;
