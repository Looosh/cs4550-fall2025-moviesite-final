require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");




const app = express();
app.use(cors());
app.use(express.json());

// connect to MongoDB
connectDB();

// Mount auth routes
app.use("/auth", require("./routes/auth.routes"));
app.use("/users", require("./routes/user.routes"));
app.use("/reviews", require("./routes/review.routes"));
app.use("/movies", require("./routes/movie.routes"));
app.use("/favorites", require("./routes/favorite.routes"));



const authMiddleware = require("./middleware/auth.middleware");

app.get("/auth/check", authMiddleware, (req, res) => {
  res.json({ message: "Token valid!", user: req.user });
});


app.get("/", (req, res) => {
  res.json({ status: "Movie Backend Running 🎬" });
 

});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);

});
