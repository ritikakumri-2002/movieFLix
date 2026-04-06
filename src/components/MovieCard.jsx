import LazyImage from "./LazyImage";

function MovieCard({ movie, onClick }) {
  return (
    <article className="movie-card" onClick={() => onClick && onClick(movie)}>
      <div className="movie-thumb">
        <LazyImage src={movie.image} alt={movie.name} />
      </div>
      <div className="movie-info">
        <p className="movie-title">{movie.name}</p>
        <small>
          {movie.category} · {movie.year}
        </small>
      </div>
    </article>
  );
}

export default MovieCard;
