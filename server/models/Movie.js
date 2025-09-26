const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  publicId: { type: String },
  thumbnailId: { type: String },
  rating: { type: Number },
  duration: { type: Number },
  year: { type: Number },
  category: { type: String, required: true },
  genres: [{ type: String }]
}, { timestamps: true });

const Movie = mongoose.model('Movie', movieSchema);

module.exports = Movie;
