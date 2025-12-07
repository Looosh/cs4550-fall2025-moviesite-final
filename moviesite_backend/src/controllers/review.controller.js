const Review = require("../models/Review");

// Create a new review
async function createReview(req, res) {
  try {
    const { movieId } = req.params;
    const { rating, text } = req.body;

    if (!rating || !text) {
      return res.status(400).json({ message: "Rating and text required" });
    }

    const review = await Review.create({
      author: req.user.id,
      movie: movieId,
      rating,
      text,
    });

    res.status(201).json({
      message: "Review created",
      review
    });
  } catch (err) {
    console.error("createReview error:", err);
    res.status(500).json({ message: "Server error" });
  }
}

// Get reviews for a movie
async function getReviewsByMovie(req, res) {
  try {
    const { movieId } = req.params;

    const reviews = await Review.find({ movie: movieId })
      .populate("author", "username role");

    res.json(reviews);
  } catch (err) {
    console.error("getReviewsByMovie error:", err);
    res.status(500).json({ message: "Server error" });
  }
}

// Get reviews by a user
async function getReviewsByUser(req, res) {
  try {
    const { userId } = req.params;

    const reviews = await Review.find({ author: userId })
      .populate("movie", "title posterUrl");

    res.json(reviews);
  } catch (err) {
    console.error("getReviewsByUser error:", err);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = {
  createReview,
  getReviewsByMovie,
  getReviewsByUser,
};
