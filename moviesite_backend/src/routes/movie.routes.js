const express = require("express");
const router = express.Router();
const {
  getAllMovies,
  searchMovies,
  getMovieById,
} = require("../controllers/movie.controller");

router.get("/", getAllMovies);
router.get("/search", searchMovies);
router.get("/:id", getMovieById);

module.exports = router;
