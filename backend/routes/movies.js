
import express from "express";
import Movie from "../models/Movie.js";
import { timingSafeEqual } from "node:crypto";

const router = express.Router();

// Admin authentication middleware
function adminAuth(req, res, next) {
  const adminKey = process.env.ADMIN_KEY;
  const providedKey = req.headers["x-admin-key"];

  if (!adminKey) {
    return res.status(500).json({
      message: "Admin authentication is not configured"
    });
  }

  if (
    typeof providedKey !== "string" ||
    Buffer.byteLength(providedKey) !== Buffer.byteLength(adminKey) ||
    !timingSafeEqual(Buffer.from(providedKey), Buffer.from(adminKey))
  ) {
    return res.status(401).json({
      message: "Unauthorized: Invalid admin key"
    });
  }

  next();
}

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

// POST: Add a movie (admin only)
router.post("/", adminAuth, async (req, res) => {
  try {
    const movie = await Movie.create(req.body);
    res.status(201).json(movie);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
