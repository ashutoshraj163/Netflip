require('dotenv').config()
const express = require('express')
const cors = require('cors')
const cloudinary = require('cloudinary').v2
const crypto = require('crypto')
const { initializeApp, applicationDefault } = require('firebase-admin/app')
const authRoutes = require('./routes/auth')
const connectDB = require('./db')
const Movie = require('./models/Movie')

// Initialize Firebase Admin SDK
initializeApp({
  credential: applicationDefault(),
  databaseURL: process.env.FIREBASE_DATABASE_URL
})

// Connect to MongoDB
connectDB()

const seedMovies = async () => {
  try {
    // Clear existing movies
    await Movie.deleteMany({})
    console.log('Cleared existing movies')

    const sampleMovies = [
      {
        title: 'Trending Blockbuster',
        description: 'The hottest movie right now that everyone is watching',
        publicId: 'samples/elephants',
        thumbnailId: 'samples/landscapes/beach-boat',
        rating: 9.2,
        duration: 130,
        year: 2024,
        category: 'trending',
        genres: ['Action', 'Drama']
      },
      {
        title: 'Popular Classic',
        description: 'A timeless favorite loved by millions',
        publicId: 'samples/elephants',
        thumbnailId: 'samples/cityscapes/paris',
        rating: 8.7,
        duration: 115,
        year: 2023,
        category: 'popular',
        genres: ['Comedy', 'Romance']
      },
      {
        title: 'Action Hero',
        description: 'High-octane thrills and explosions',
        publicId: 'samples/elephants',
        thumbnailId: 'samples/landscapes/nature-beach',
        rating: 8.0,
        duration: 140,
        year: 2024,
        category: 'action',
        genres: ['Action', 'Adventure']
      },
      {
        title: 'Laugh Riot',
        description: 'Hilarious comedy that will make you laugh out loud',
        publicId: 'samples/elephants',
        thumbnailId: 'samples/animals/dog',
        rating: 7.9,
        duration: 95,
        year: 2023,
        category: 'comedy',
        genres: ['Comedy']
      },
      {
        title: 'Emotional Drama',
        description: 'A touching story about life and love',
        publicId: 'samples/elephants',
        thumbnailId: 'samples/food/pizza',
        rating: 8.3,
        duration: 125,
        year: 2024,
        category: 'drama',
        genres: ['Drama']
      },
      {
        title: 'Horror Night',
        description: 'Terrifying tales that will keep you up at night',
        publicId: 'samples/elephants',
        thumbnailId: 'samples/landscapes/skyline',
        rating: 7.5,
        duration: 105,
        year: 2023,
        category: 'horror',
        genres: ['Horror', 'Thriller']
      }
    ]

    const savedMovies = await Movie.insertMany(sampleMovies)
    console.log(`${savedMovies.length} sample movies seeded successfully`)
  } catch (error) {
    console.error('Error seeding movies:', error)
  }
}

seedMovies()

const app = express()
app.use(cors())
app.use(express.json())

// Auth routes
app.use('/api/auth', authRoutes)

// Movie routes using MongoDB
app.get('/api/movies', async (req, res) => {
  try {
    const category = req.query.category
    let query = {}
    if (category) {
      query.category = category
    }
    const movies = await Movie.find(query)
    res.json(movies)
  } catch (error) {
    res.status(500).json({ error: 'Server error' })
  }
})

app.get('/api/movies/featured', async (req, res) => {
  try {
    let movie = await Movie.findOne({ category: 'trending' })
    if (!movie) {
      movie = await Movie.findOne()
    }
    if (!movie) return res.status(404).json({ error: 'Not found' })
    res.json(movie)
  } catch (error) {
    res.status(500).json({ error: 'Server error' })
  }
})

app.get('/api/movies/:id', async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id)
    if (!movie) return res.status(404).json({ error: 'Not found' })
    res.json(movie)
  } catch (error) {
    res.status(500).json({ error: 'Server error' })
  }
})

// Endpoint to sign upload params (for signed uploads)
app.get('/api/upload/sign', (req, res) => {
  // Create a short-lived signature server-side
  const timestamp = Math.round(Date.now() / 1000)
  const paramsToSign = {
    timestamp,
    // any other params you want to include in signature
  }

  const signature = cloudinary.utils.api_sign_request(paramsToSign, process.env.CLOUDINARY_API_SECRET)
  res.json({ signature, timestamp, api_key: process.env.CLOUDINARY_API_KEY, cloud_name: process.env.CLOUDINARY_CLOUD_NAME })
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`)
})
