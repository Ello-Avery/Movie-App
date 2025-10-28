import MovieCard from "../component/MovieCard";
import FilterGroup from "../component/FilterGroup";
import { useEffect } from "react";
import { useMovies } from "../context/MovieContext";
import "../css/Home.css";

function Home() {
  const { movies, error, loading, loadPopular, genres } = useMovies();

  useEffect(() => {
    loadPopular();
  }, [loadPopular]);

  return (
    <div className="home">
      <div className="sidebar">
        <FilterGroup title="Genres" filters={genres} />
      </div>
      <div className="movies-panel">
        {error && <div className="error-message">{error}</div>}
        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <div className="movies-grid">
            {movies.map((movie) => (
              <MovieCard movie={movie} key={movie.id} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
