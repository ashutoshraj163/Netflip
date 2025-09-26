import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PlayIcon, StarIcon, HeartIcon } from '@heroicons/react/24/solid'
import VideoPlayer from './VideoPlayer'
import userData from '../services/userDataService'
import { useNavigate } from 'react-router-dom'

const MovieCard = ({ movie, cloudName }) => {
  const [showPlayer, setShowPlayer] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  // Initialize bookmark state and sync if the movie prop changes
  const [bookmarked, setBookmarked] = useState(() => userData.isBookmarked(movie))

  const navigate = useNavigate()

  // This effect correctly handles the delay for showing the video player.
  // It cleans up the timer to prevent bugs if the user hovers away quickly.
  useEffect(() => {
    let timerId

    if (isHovered) {
      // Set a timer to show the player after 800ms of hovering
      timerId = setTimeout(() => {
        setShowPlayer(true)
      }, 800)
    } else {
      // If not hovered, immediately hide the player
      setShowPlayer(false)
    }

    // Cleanup function: This is crucial. It clears the timer
    // if the component unmounts or if `isHovered` becomes false.
    return () => {
      clearTimeout(timerId)
    }
  }, [isHovered]) // This effect re-runs whenever `isHovered` changes

  // Sync bookmark state if the movie prop ever changes
  useEffect(() => {
    setBookmarked(userData.isBookmarked(movie))
  }, [movie])

  const thumbnailUrl = `https://res.cloudinary.com/${cloudName}/image/upload/w_300,h_200,c_fill,q_auto,f_auto/${movie.thumbnailId}`

  const handlePlayClick = () => {
    const id = movie.id || movie.publicId
    if (id) {
      navigate(`/watch/${id}`)
    } else {
      // Fallback for cases where navigation might not work
      const url = `https://res.cloudinary.com/${cloudName}/video/upload/${movie.publicId}`
      window.open(url, '_blank')
    }
  }

  const handleToggleBookmark = (e) => {
    e.stopPropagation() // Prevent card's onClick if it were to have one
    const isNowBookmarked = userData.toggleBookmark(movie)
    setBookmarked(isNowBookmarked)
  }

  return (
    <motion.div
      className="relative flex-shrink-0 w-[300px] h-[200px] rounded-lg overflow-hidden shadow-lg"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.05, zIndex: 20 }}
      transition={{ duration: 0.3 }}
    >
      <AnimatePresence>
        {showPlayer ? (
          <motion.div
            key="player"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0"
          >
            <VideoPlayer
              publicId={movie.previewId || movie.publicId}
              cloudName={cloudName}
              className="w-full h-full object-cover"
              movie={movie}
            />
          </motion.div>
        ) : (
          <motion.img
            key="thumbnail"
            src={thumbnailUrl}
            alt={movie.title}
            className="w-full h-full object-cover"
            loading="lazy"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent p-4 flex flex-col justify-end"
          >
            <h3 className="text-xl font-bold text-white mb-2 line-clamp-1">{movie.title}</h3>
            <div className="flex items-center space-x-4 text-sm text-gray-300 mb-3">
              <div className="flex items-center">
                <StarIcon className="w-4 h-4 text-yellow-500 mr-1" />
                <span>{movie.rating}</span>
              </div>
              <span>{movie.duration}m</span>
              <span>{movie.year}</span>
            </div>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {movie.genres?.slice(0, 3).map((genre) => (
                <span
                  key={genre}
                  className="px-2 py-0.5 bg-white/20 rounded-full text-xs text-white"
                >
                  {genre}
                </span>
              ))}
            </div>
            <div className="flex items-center space-x-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handlePlayClick}
                className="flex items-center justify-center gap-2 flex-grow px-4 py-2 bg-white text-black rounded-md font-semibold text-sm"
              >
                <PlayIcon className="w-5 h-5" /> Play
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleToggleBookmark}
                className={`p-2.5 rounded-full transition-colors ${
                  bookmarked ? 'bg-red-600/90' : 'bg-white/20 hover:bg-white/30'
                }`}
                aria-label="Toggle Bookmark"
              >
                <HeartIcon className="w-5 h-5 text-white" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default MovieCard