import Movie from "../models/Movie.js";

import express from "express";


const router = express.Router();

// GET: Fetch all published movies
router.get("/", async (req, res) => {
  try {
    const movies = await Movie.find({ isPublished: true });
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET: Fetch one movie
router.get("/:id", async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    res.json(movie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST: Add a movie (temporary admin protection)
router.post("/", async (req, res) => {
  try {
    const movie = await Movie.create(req.body);
    res.status(201).json(movie);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
