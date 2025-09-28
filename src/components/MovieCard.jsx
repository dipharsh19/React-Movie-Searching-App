import React from "react";

const MovieCard = ({ movie }) => {
  const { Title, Year, Poster, Type } = movie;

  return (
    <div className="movie-card">
      <img
        src={Poster !== "N/A" ? Poster : "/no-movie.png"}
        alt={Title}
      />

      <div className="movie-info">
        <h3>{Title}</h3>
        <p>{Type?.toUpperCase()} • {Year}</p>
      </div>
    </div>
  );
};

export default MovieCard;
