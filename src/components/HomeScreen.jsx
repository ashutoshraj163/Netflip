import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import VideoPlayer from './VideoPlayer'
import MovieRow from './MovieRow'
import LoadingSpinner from './LoadingSpinner'
import { fetchMoviesByCategory, getFeaturedMovie } from '../services/contentService'
import { PlayIcon, InformationCircleIcon } from '@heroicons/react/24/solid'

import Header from './common/Header'

const HomeScreen = ({ videoOptions }) => {
  const [movies, setMovies] = useState({})
  const [featuredMovie, setFeaturedMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showHeroVideo, setShowHeroVideo] = useState(false)

  useEffect(() => {
    loadContent()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const loadContent = async () => {
    try {
      setLoading(true)
      const featured = await getFeaturedMovie()
      setFeaturedMovie(featured)

      const categories = ['trending', 'popular', 'action', 'comedy', 'drama', 'horror']
      const movieData = {}

      for (const category of categories) {
        movieData[category] = await fetchMoviesByCategory(category)
      }

      setMovies(movieData)
    } catch (err) {
      setError(err.message)
      console.error('Error loading content:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <LoadingSpinner />
  if (error)
    return (
      <div className="error-screen">
        <h2>Something went wrong</h2>
        <p>{error}</p>
        <button onClick={loadContent}>Try Again</button>
      </div>
    )

  return (
    <>
      <Header />
      <motion.div 
        className="homescreen"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {featuredMovie && (
          <div className="relative h-[95vh] w-full">
            <div className="absolute inset-0 bg-gradient-to-t from-netflix-dark via-transparent to-netflix-dark/60 z-10" />
            
            {showHeroVideo ? (
              <VideoPlayer
                publicId={featuredMovie.publicId}
                cloudName={videoOptions.cloudName}
                className="h-full w-full object-cover"
                movie={featuredMovie}
              />
            ) : (
              <motion.div 
                className="relative h-full w-full"
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
              >
                <img
                  src={`https://res.cloudinary.com/${videoOptions.cloudName}/image/upload/w_1920,h_1080,c_fill,q_auto,f_auto/${featuredMovie.thumbnailId}`}
                  alt={featuredMovie.title}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            )}

            <motion.div 
              className="absolute bottom-1/4 left-16 z-20 max-w-2xl"
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <h1 className="text-6xl font-bold text-white mb-4 font-netflix">
                {featuredMovie.title}
              </h1>
              <p className="text-lg text-gray-100 mb-8">
                {featuredMovie.description}
              </p>
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowHeroVideo(true)}
                  className="flex items-center px-8 py-3 bg-white hover:bg-white/90 text-netflix-dark rounded-md font-semibold transition-colors"
                >
                  <PlayIcon className="w-6 h-6 mr-2" /> Play
                </button>
                <button className="flex items-center px-8 py-3 bg-gray-500/70 hover:bg-gray-500/90 text-white rounded-md font-semibold transition-colors">
                  <InformationCircleIcon className="w-6 h-6 mr-2" /> More Info
                </button>
              </div>
            </motion.div>
          </div>
        )}

        <div className="movie-rows relative z-20 -mt-40 bg-gradient-to-b from-transparent to-netflix-dark pb-20">
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <MovieRow title="Trending Now" movies={movies.trending} cloudName={videoOptions.cloudName} isLargeRow={true} />
            <MovieRow title="Popular Movies" movies={movies.popular} cloudName={videoOptions.cloudName} />
            <MovieRow title="Action & Adventure" movies={movies.action} cloudName={videoOptions.cloudName} />
            <MovieRow title="Comedy Movies" movies={movies.comedy} cloudName={videoOptions.cloudName} />
            <MovieRow title="Drama" movies={movies.drama} cloudName={videoOptions.cloudName} />
            <MovieRow title="Horror" movies={movies.horror} cloudName={videoOptions.cloudName} />
          </motion.div>
        </div>
      </motion.div>
    </>
  )
}

export default HomeScreen
