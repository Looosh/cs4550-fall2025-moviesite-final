const Movie = require("../models/Movie");

// List all movies
async function getAllMovies(req, res) {
  try {
    const movies = await Movie.find({});
    res.json(movies);
  } catch (err) {
    console.error("getAllMovies error:", err);
    res.status(500).json({ message: "Server error" });
  }
}

// Search movies by title
async function searchMovies(req, res) {
  try {
    const { q } = req.query;
    if (!q || q.trim() === "") {
      return res.status(400).json({ message: "Query parameter q is required" });
    }

    const regex = new RegExp(q, "i");
    const movies = await Movie.find({ title: regex });

    res.json(movies);
  } catch (err) {
    console.error("searchMovies error:", err);
    res.status(500).json({ message: "Server error" });
  }
}

// Get movie details by id
async function getMovieById(req, res) {
  try {
    const { id } = req.params;
    const movie = await Movie.findById(id);

    if (!movie) return res.status(404).json({ message: "Movie not found" });

    res.json(movie);
  } catch (err) {
    console.error("getMovieById error:", err);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = {
  getAllMovies,
  searchMovies,
  getMovieById,
};
