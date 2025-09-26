const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'

const SAMPLE_MOVIES = {
  trending: [
    {
      id: '1',
      title: 'Sample Movie 1',
      description: 'An exciting adventure movie',
      publicId: 'cld-sample-video',
      thumbnailId: 'cld-sample-image',
      previewId: 'cld-sample-video',
      rating: 8.5,
      duration: 120,
      year: 2023,
      genres: ['Action', 'Adventure']
    }
  ],
  popular: [
    {
      id: '2',
      title: 'Sample Movie 2',
      description: 'A thrilling drama',
      publicId: 'sample',
      thumbnailId: 'cld-sample-image',
      previewId: 'sample',
      rating: 7.8,
      duration: 105,
      year: 2023,
      genres: ['Drama', 'Thriller']
    }
  ]
}

export const fetchMoviesByCategory = async (category) => {
  try {
    const response = await fetch(`${API_BASE_URL}/movies?category=${category}`)
    if (response.ok) {
      const data = await response.json()
      return data
    } else {
      console.log('Using sample data for category:', category)
      return SAMPLE_MOVIES[category] || []
    }
  } catch (error) {
    console.error('Error fetching movies:', error)
    return SAMPLE_MOVIES[category] || []
  }
}

export const getFeaturedMovie = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/movies/featured`)
    if (response.ok) {
      const data = await response.json()
      return data
    } else {
      return {
        id: 'featured',
        title: 'Featured Sample Movie',
        description: 'This is a sample featured movie for demonstration purposes.',
        publicId: 'cld-sample-video',
        thumbnailId: 'cld-sample-image',
        rating: 9.0,
        duration: 140,
        year: 2023,
        genres: ['Action', 'Drama']
      }
    }
  } catch (error) {
    console.error('Error fetching featured movie:', error)
    return null
  }
}

export const searchMovies = async (query) => {
  try {
    const response = await fetch(`${API_BASE_URL}/movies/search?q=${encodeURIComponent(query)}`)
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Search error:', error)
    return []
  }
}

export const getMovieDetails = async (movieId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/movies/${movieId}`)
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error fetching movie details:', error)
    return null
  }
}
