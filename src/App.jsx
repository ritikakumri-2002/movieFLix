import { useEffect, useMemo, useState } from "react";
import Login from "./pages/login";
import Home from "./pages/home";
import Search from "./pages/search";
import Navbar from "./components/Navbar";

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("home");
  const [selectedMovieId, setSelectedMovieId] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  const handleLogin = (userName) => {
    localStorage.setItem("user", userName);
    setUser(userName);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  const handleMovieClick = (movie) => {
    setSelectedMovieId(movie.id);
    setPage("preview");
  };

  const pageTitle = useMemo(() => {
    if (page === "tv") return "TV Shows";
    if (page === "movies") return "Movies";
    if (page === "games") return "Video Games";
    if (page === "search") return "Search";
    if (page === "preview") return "Preview";
    return "Home";
  }, [page]);

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  const selectedCategory =
    page === "tv"
      ? "TV Shows"
      : page === "movies"
      ? "Movies"
      : page === "games"
      ? "Video Games"
      : "All";

  return (
    <div className="app-shell">
      <Navbar user={user} page={page} setPage={setPage} onLogout={handleLogout} />
      <main className="page page-fade" key={page}>
        {page === "search" ? (
          <Search onMovieClick={handleMovieClick} />
        ) : page === "preview" ? (
          <Preview movieId={selectedMovieId} onBack={() => setPage("home")} />
        ) : (
          <Home category={selectedCategory} pageTitle={pageTitle} onMovieClick={handleMovieClick} />
        )}
      </main>
    </div>
  );
}

export default App; 