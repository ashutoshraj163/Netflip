import React, { useRef, useEffect, useState } from 'react'
import userData from '../services/userDataService'

const VideoPlayer = ({ publicId, cloudName = da9i1o7xx , className = 'video-player', posterId, movie }) => {
  const videoRef = useRef(null)
  const saveTimerRef = useRef(null)
  const [bookmarked, setBookmarked] = useState(false)

  // Construct a Cloudinary delivery URL with basic auto transformations
  const src = publicId
    ? `https://res.cloudinary.com/${cloudName}/video/upload/q_auto,f_auto/${publicId}`
    : null

  const poster = posterId
    ? `https://res.cloudinary.com/${cloudName}/image/upload/q_auto,f_auto/${posterId}`
    : undefined

  useEffect(() => {
    setBookmarked(movie ? userData.isBookmarked(movie) : false)
  }, [movie])

  useEffect(() => {
    const el = videoRef.current
    if (!el) return

    const onPlay = () => {
      // Record that user started watching
      if (movie) userData.recordWatch(movie, Math.floor(el.currentTime))
      // start periodic saves every 5 seconds
      if (saveTimerRef.current) clearInterval(saveTimerRef.current)
      saveTimerRef.current = setInterval(() => {
        if (movie && !el.paused) userData.updateLastPosition(movie, Math.floor(el.currentTime))
      }, 5000)
    }

    const onPause = () => {
      if (saveTimerRef.current) clearInterval(saveTimerRef.current)
      if (movie) userData.updateLastPosition(movie, Math.floor(el.currentTime))
    }

    const onEnded = () => {
      if (saveTimerRef.current) clearInterval(saveTimerRef.current)
      if (movie) userData.updateLastPosition(movie, Math.floor(el.currentTime))
    }

    el.addEventListener('play', onPlay)
    el.addEventListener('pause', onPause)
    el.addEventListener('ended', onEnded)

    return () => {
      el.removeEventListener('play', onPlay)
      el.removeEventListener('pause', onPause)
      el.removeEventListener('ended', onEnded)
      if (saveTimerRef.current) clearInterval(saveTimerRef.current)
    }
  }, [publicId, movie])

  const handleToggleBookmark = () => {
    if (!movie) return
    const newState = userData.toggleBookmark(movie)
    setBookmarked(Boolean(newState))
  }

  if (!src) return null

  return (
    <div className="video-container" style={{ position: 'relative' }}>
      <video
        ref={videoRef}
        className={className}
        controls
        playsInline
        preload="metadata"
        poster={poster}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Bookmark button (simple, unobtrusive) */}
      {movie && (
        <button
          onClick={handleToggleBookmark}
          aria-pressed={bookmarked}
          title={bookmarked ? 'Remove bookmark' : 'Add bookmark'}
          style={{
            position: 'absolute',
            right: 12,
            top: 12,
            background: bookmarked ? '#e50914' : 'rgba(0,0,0,0.5)',
            color: 'white',
            border: 'none',
            padding: '8px 10px',
            borderRadius: 6,
            cursor: 'pointer',
            zIndex: 10,
          }}
        >
          {bookmarked ? '★ Bookmarked' : '☆ Bookmark'}
        </button>
      )}
    </div>
  )
}

export default VideoPlayer
