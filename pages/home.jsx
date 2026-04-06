import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getMovies } from "../api";
import MovieCard from "../components/MovieCard";

function Home({ category = "All", pageTitle = "Home" }) {
  const [items, setItems] = useState([]);
  const [visibleCount, setVisibleCount] = useState(24);
  const [loading, setLoading] = useState(true);
  const loadMoreRef = useRef(null);

  useEffect(() => {
    let active = true;
    getMovies().then((data) => {
      if (active) {
        setItems(data.results);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const filteredItems = useMemo(() => {
    if (category === "All") return items;
    return items.filter((item) => item.category === category);
  }, [items, category]);

  const visibleItems = useMemo(() => filteredItems.slice(0, visibleCount), [filteredItems, visibleCount]);
  const topShow = useMemo(() => filteredItems[0], [filteredItems]);

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => Math.min(filteredItems.length, prev + 24));
  }, [filteredItems.length]);

  useEffect(() => {
    if (!loadMoreRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((prev) => Math.min(filteredItems.length, prev + 24));
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(loadMoreRef.current);
    return () => observer.disconnect();
  }, [filteredItems.length]);

  return (
    <section className="home-page">
      <div className="hero-card">
        <div className="hero-content">
          <span className="eyebrow">Today’s top show</span>
          <h1>{topShow ? topShow.name : "Loading the top show..."}</h1>
          <p>{topShow ? topShow.description : "Choose a title from the curated storefront below."}</p>
          {topShow && (
            <div className="hero-meta">
              <span>{topShow.category}</span>
              <span>{topShow.year}</span>
            </div>
          )}
        </div>
        {topShow && (
          <div className="hero-image">
            <img src={topShow.image} alt={topShow.name} />
          </div>
        )}
      </div>

      <div className="section-title">
        <div>
          <p className="label">Category</p>
          <h2>{pageTitle}</h2>
          <p className="subtext">
            {category === "All" ? "All categories" : category} · {filteredItems.length.toLocaleString()} entries
          </p>
        </div>
      </div>

      <div className="grid">
        {visibleItems.map((item) => (
          <MovieCard key={item.id} movie={item} />
        ))}
      </div>

      {loading && <div className="status">Loading storefront…</div>}

      {!loading && visibleCount < filteredItems.length && (
        <div ref={loadMoreRef} className="load-more-trigger">
          <button className="load-more" onClick={loadMore}>
            Show more titles
          </button>
        </div>
      )}
    </section>
  );
}

export default Home;
