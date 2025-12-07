const mongoose = require("mongoose");
const { Schema } = mongoose;

const MovieSchema = new Schema({
  externalId: { type: String, required: true, unique: true },
  title: String,
  posterUrl: String,
  releaseDate: Date,
  genres: [String],
}, { timestamps: true });

module.exports = mongoose.model("Movie", MovieSchema);
