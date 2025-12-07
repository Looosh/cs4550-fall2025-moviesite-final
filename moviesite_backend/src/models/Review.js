const mongoose = require("mongoose");
const { Schema } = mongoose;

const ReviewSchema = new Schema({
  author: { type: Schema.Types.ObjectId, ref: "User", required: true },
  movie:  { type: Schema.Types.ObjectId, ref: "Movie", required: true },
  rating: { type: Number, min: 0, max: 10, required: true },
  text:   { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model("Review", ReviewSchema);
