function Navbar({ user, page, setPage }) {
  const navItems = [
    { id: "home", label: "Home" },
    { id: "tv", label: "TV Shows" },
    { id: "movies", label: "Movies" },
    { id: "games", label: "Video Games" },
    { id: "search", label: "Search" }
  ];

  return (
    <header className="nav-bar">
      <div className="nav-brand">MovieSelect</div>

      <nav className="nav-links">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={page === item.id ? "nav-link active" : "nav-link"}
            onClick={() => setPage(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="nav-user">Hello, {user}</div>
    </header>
  );
}

export default Navbar;
