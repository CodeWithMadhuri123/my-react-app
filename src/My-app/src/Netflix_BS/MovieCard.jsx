import React from 'react';
import './Netflix.css';

function MovieCard({ image, title }) {
  return (
    <div className="movie-card text-center">
      <img src={image} alt={title} className="img-fluid rounded" />
        <p className="text-white mt-2">{title}</p>
      </div>
  );
}

export default MovieCard;