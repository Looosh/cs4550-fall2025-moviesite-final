const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth.middleware");
const {
  addFavorite,
  removeFavorite,
  getMyFavorites,
} = require("../controllers/favorite.controller");

router.post("/:movieId", authMiddleware, addFavorite);
router.delete("/:movieId", authMiddleware, removeFavorite);
router.get("/me", authMiddleware, getMyFavorites);

module.exports = router;
