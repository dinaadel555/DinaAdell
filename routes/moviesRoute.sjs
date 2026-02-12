const express = require('express');
const router = express.Router();

const { getAllMovies, getMovieById, searchMovies, addMovie } = require('../controllers/movieControllers');
const movieValidator = require('../validators/movieValidator');

router.get('/', getAllMovies);
router.get('/movies/:id', getMovieById);
router.get('/movies/search', searchMovies);
router.post('/', movieValidator, addMovie);

module.exports = router;
