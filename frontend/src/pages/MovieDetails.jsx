import "../css/MovieDetails.css";
import { useMovies } from "../context/MovieContext";

function MovieDetails() {
  const { movieDetails, loading, error } = useMovies(); // <-- from context

  if (loading) return <div className="loading">Loading…</div>;
  if (error) return <div className="error-message">{error}</div>;
  if (!movieDetails) return <div className="empty">No movie selected.</div>;

  const movie = movieDetails;

  console.log(movie);

  return (
    <div className="movie-display">
      <div className="movie-poster">
        <img
          className="movie-img"
          src={
            movie.poster_path
              ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
              : "/placeholder-poster.png"
          }
          alt={movie.title}
        />
      </div>

      <div className="movie-deets">
        <h2>{movie.title}</h2>
        <p className="muted">
          {movie.release_date?.split("-")[0]}
          {movie.runtime ? ` • ${movie.runtime} min` : ""}
        </p>

        <h3>Overview</h3>
        <p>{movie.overview || "No overview available."}</p>

        <h3>Rating</h3>
        <p>{movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}</p>

        {Array.isArray(movie.genres) && movie.genres.length > 0 && (
          <>
            <h3>Genres</h3>
            <p>{movie.genres.map((g) => g.name).join(", ")}</p>
          </>
        )}
      </div>
    </div>
  );
}

export default MovieDetails;
