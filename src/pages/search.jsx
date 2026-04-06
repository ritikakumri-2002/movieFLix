import { useEffect, useMemo, useState } from "react";
import { getTitles, searchTitles } from "../api";
import MovieCard from "../components/MovieCard";

function Search({ onMovieClick }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    getTitles({ page: 1, limit: 8 }).then((data) => {
      if (active) {
        setSuggestions(data.slice(0, 8));
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const delay = setTimeout(() => {
      searchTitles(query, { page: 1, limit: 60 })
        .then((data) => {
          setResults(data);
        })
        .catch(() => {
          setResults([]);
        })
        .finally(() => {
          setLoading(false);
        });
    }, 320);

    return () => clearTimeout(delay);
  }, [query]);

  const displayList = useMemo(() => {
    if (!query.trim()) return suggestions;
    return results;
  }, [query, results, suggestions]);

  return (
    <section className="search-page">
      <div className="search-header">
        <div>
          <h2>Search the storefront</h2>
          <p>Search by name, release year, or ID with debounced server calls.</p>
        </div>
        <div className="search-box">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, year or id"
          />
          {loading && <span className="small-note">Searching…</span>}
        </div>
      </div>

      <div className="suggestion-row">
        {displayList.slice(0, 8).map((item) => (
          <button key={item.id} className="pill" onClick={() => setQuery(item.name)}>
            {item.name}
          </button>
        ))}
      </div>

      <div className="grid">
        {displayList.length > 0 ? (
          displayList.slice(0, 60).map((item) => <MovieCard key={item.id} movie={item} onClick={onMovieClick} />)
        ) : (
          <div className="status">
            {query.trim() ? "No matches found. Try a different query." : "Start typing to see search suggestions."}
          </div>
        )}
      </div>
    </section>
  );
}

export default Search;
