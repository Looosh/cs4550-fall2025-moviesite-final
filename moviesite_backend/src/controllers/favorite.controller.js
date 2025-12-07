const Favorite = require("../models/Favorite");

// Add movie to favorites
async function addFavorite(req, res) {
  try {
    const { movieId } = req.params;

    // Prevent duplicates
    const exists = await Favorite.findOne({
      user: req.user.id,
      movie: movieId,
    });

    if (exists) {
      return res.status(400).json({ message: "Already in favorites" });
    }

    await Favorite.create({
      user: req.user.id,
      movie: movieId,
    });

    res.json({ message: "Added to favorites" });
  } catch (err) {
    console.error("addFavorite error:", err);
    res.status(500).json({ message: "Server error" });
  }
}

// Remove movie from favorites
async function removeFavorite(req, res) {
  try {
    const { movieId } = req.params;

    await Favorite.findOneAndDelete({
      user: req.user.id,
      movie: movieId,
    });

    res.json({ message: "Removed from favorites" });
  } catch (err) {
    console.error("removeFavorite error:", err);
    res.status(500).json({ message: "Server error" });
  }
}

// Get current user's favorites (with movie info)
async function getMyFavorites(req, res) {
  try {
    const favorites = await Favorite.find({ user: req.user.id })
      .populate("movie", "title posterUrl genres");

    res.json(favorites);
  } catch (err) {
    console.error("getMyFavorites error:", err);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = {
  addFavorite,
  removeFavorite,
  getMyFavorites,
};
