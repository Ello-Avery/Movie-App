import { Link, useNavigate } from "react-router-dom";
import { useMovies } from "../context/MovieContext";
import "../css/NavBar.css";

function NavBar() {
  const { searchQuery, setSearchQuery, performSearch, loading } = useMovies();

  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    await performSearch();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">Movie App</Link>
      </div>
      <form className="search-form" onSubmit={onSubmit}>
        <input
          type="text"
          placeholder="Search for movies"
          className="search-input"
          onChange={(e) => setSearchQuery(e.target.value)}
          disabled={loading}
          value={searchQuery}
        />
        <button type="submit" className="search-button" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>
      <div className="navbar-links">
        <Link to="/" className="navbar-link">
          Home
        </Link>
        <Link to="/favorites" className="navbar-link">
          Favorites
        </Link>
      </div>
    </nav>
  );
}

export default NavBar;
