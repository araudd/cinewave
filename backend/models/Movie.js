
import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      default: ""
    },
    year: {
      type: Number
    },
    genre: {
      type: String
    },
    poster: {
      type: String
    },
    videoUrl: {
      type: String
    },
    type: {
      type: String,
      enum: ["movie", "series"],
      default: "movie"
    },
    isPublished: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const Movie = mongoose.model("Movie", movieSchema);

export default Movie;
