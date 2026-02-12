const express = require("express");
const moviesRoute = require("./routes/moviesRoute");
const requestLogger = require("./milldleware/moviesModdleware");

const app = express();
app.use(express.json());  // Middleware to تحويل JSON 

app.use("/movies", requestLogger); // Middleware to log requests
app.use("/movies", moviesRoute); // Routes for movies

module.exports = app;






