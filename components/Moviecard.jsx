import LazyImage from "./LazyImage";

function MovieCard({ movie }) {
  return (
    <article className="movie-card">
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
