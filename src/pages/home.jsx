import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getTitles } from "../api";
import MovieCard from "../components/MovieCard";

function Home({ category = "All", pageTitle = "Home", onMovieClick }) {
  const [items, setItems] = useState([]);
  const [visibleCount, setVisibleCount] = useState(24);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const loadMoreRef = useRef(null);

  useEffect(() => {
    let active = true;
    setLoading(true);

    getTitles({ page, limit: 50 })
      .then((data) => {
        if (!active) return;
        setItems((prev) => [...prev, ...data]);
        setHasMore(data.length >= 50);
      })
      .catch(() => {
        if (active) setHasMore(false);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [page]);

  const filteredItems = useMemo(() => {
    if (category === "All") return items;
    return items.filter((item) => item.category === category);
  }, [items, category]);

  const visibleItems = useMemo(() => filteredItems.slice(0, visibleCount), [filteredItems, visibleCount]);
  const topShow = useMemo(() => filteredItems[0], [filteredItems]);

  const loadMore = useCallback(() => {
    if (hasMore) {
      setPage((current) => current + 1);
      setVisibleCount((prev) => prev + 24);
    }
  }, [hasMore]);

  useEffect(() => {
    if (!loadMoreRef.current || !hasMore) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          loadMore();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(loadMoreRef.current);
    return () => observer.disconnect();
  }, [hasMore, loadMore]);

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
          <MovieCard key={item.id} movie={item} onClick={onMovieClick} />
        ))}
      </div>

      {loading && <div className="status">Loading storefront…</div>}

      {!loading && hasMore && (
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
