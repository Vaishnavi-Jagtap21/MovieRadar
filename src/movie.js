import React, { useState } from 'react';
import './movie.css';

const API_KEY = 'thewdb'; 

function Movie() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState('');

  const searchMovies = async (e) => {
    e.preventDefault();
    if (!query.trim()) {
      setError('Please enter a movie title.');
      return;
    }
    try {
      const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`);
      const data = await res.json();
      if (data.Response === 'True') {
        setMovies(data.Search);
        setError('');
      } else {
        setError(data.Error);
        setMovies([]);
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="app">
      <h1>🎬 Movie_Radar</h1>
      <form onSubmit={searchMovies} className="form">
        <input
          type="text"
          placeholder="Search for a movie..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
      {error && <p className="error">{error}</p>}
      <div className="movie-list">
        {movies.map((movie) => (
          <div key={movie.imdbID} className="movie-card">
            <img
              src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/200x300?text=No+Image'}
              alt={movie.Title}
            />
            <div className="movie-info">
              <h3>{movie.Title}</h3>
              <p><strong>Year:</strong> {movie.Year}</p>
              <p><strong>Type:</strong> {movie.Type}</p>
              <a
                href={`https://www.imdb.com/title/${movie.imdbID}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on IMDb
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Movie;
