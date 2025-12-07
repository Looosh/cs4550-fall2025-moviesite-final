require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Movie = require("../models/Movie");
const movies = require("../data/movies");

async function seedMovies() {
  try {
    await connectDB();
    console.log("Connected to DB");

    await Movie.deleteMany({});
    console.log("Cleared existing movies");

    const inserted = await Movie.insertMany(movies);
    console.log(`Inserted ${inserted.length} movies`);
    
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seedMovies();
