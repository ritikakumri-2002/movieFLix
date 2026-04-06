import { useMemo, useState } from "react";
import Login from "./pages/login";
import Home from "./pages/home";
import Search from "./pages/search";
import Navbar from "./components/Navbar";

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("home");

  const pageTitle = useMemo(() => {
    if (page === "tv") return "TV Shows";
    if (page === "movies") return "Movies";
    if (page === "games") return "Video Games";
    if (page === "search") return "Search";
    return "Home";
  }, [page]);

  if (!user) {
    return <Login onLogin={setUser} />;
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
      <Navbar user={user} page={page} setPage={setPage} />
      <main className="page page-fade" key={page}>
        {page === "search" ? (
          <Search />
        ) : (
          <Home category={selectedCategory} pageTitle={pageTitle} />
        )}
      </main>
    </div>
  );
}

export default App; 