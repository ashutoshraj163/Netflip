import React from 'react'
import MovieCard from './MovieCard'

const MovieRow = ({ title, movies = [], cloudName, isLargeRow = false }) => {
  return (
    <div className={`movie-row ${isLargeRow ? 'movie-row--large' : ''}`}>
      <h2 className="row-title">{title}</h2>
      <div className="row-movies">
        {movies && movies.length > 0 ? (
          movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} cloudName={cloudName} />
          ))
        ) : (
          <div className="no-movies">No movies available</div>
        )}
      </div>
    </div>
  )
}

export default MovieRow
