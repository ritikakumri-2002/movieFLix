import { useEffect, useState } from "react";
import { getTitleById, getTitleImages } from "../api";
import LazyImage from "../components/LazyImage";

function Preview({ movieId, onBack }) {
  const [movie, setMovie] = useState(null);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!movieId) return;
    setLoading(true);

    Promise.all([
      getTitleById(movieId).catch(() => null),
      getTitleImages(movieId).catch(() => [])
    ]).then(([movieData, imagesData]) => {
      setMovie(movieData);
      setImages(imagesData.slice(0, 6)); // Limit to 6 images
    }).finally(() => {
      setLoading(false);
    });
  }, [movieId]);

  if (loading) {
    return (
      <section className="preview-page">
        <div className="status">Loading preview…</div>
      </section>
    );
  }

  if (!movie) {
    return (
      <section className="preview-page">
        <div className="status">Movie not found.</div>
        <button onClick={onBack}>Back</button>
      </section>
    );
  }

  return (
    <section className="preview-page">
      <div className="preview-header">
        <button className="back-btn" onClick={onBack}>
          ← Back
        </button>
        <h1>{movie.name}</h1>
      </div>

      <div className="preview-content">
        <div className="preview-image">
          <LazyImage src={movie.image} alt={movie.name} />
        </div>
        <div className="preview-details">
          <div className="preview-meta">
            <span>{movie.category}</span>
            <span>{movie.year}</span>
          </div>
          <p className="preview-description">{movie.description}</p>
        </div>
      </div>

      {images.length > 0 && (
        <div className="preview-gallery">
          <h3>Images</h3>
          <div className="gallery-grid">
            {images.map((img, index) => (
              <LazyImage key={index} src={img.url || img} alt={`${movie.name} ${index + 1}`} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default Preview;