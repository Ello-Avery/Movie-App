import {
  createContext,
  useState,
  useContext,
  useEffect,
  useCallback,
} from "react";
import {
  getPopularMovies,
  searchMovies,
  getMovieGenres,
  getMoviesByGenre,
  getMovieByID,
} from "../services/api";

const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext);

export const MovieProvider = ({ children }) => {
  /*------------- Search logic -----------------*/

  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadPopular = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const popular = await getPopularMovies();
      setMovies(popular ?? []);
    } catch (err) {
      console.log(err);
      setError("Failed to load movies");
    } finally {
      setLoading(false);
    }
  }, []);

  const performSearch = useCallback(
    async (query) => {
      const q = (query ?? searchQuery).trim();
      if (!q) return;

      setLoading(true);
      setError(null);

      try {
        const searchResults = await searchMovies(q);
        setMovies(searchResults ?? []);
        setError(null);
        console.log(movies);
      } catch (err) {
        console.log(err);
        setError("Failed to search movies...");
      } finally {
        setLoading(false);
      }
    },
    [searchQuery]
  );

  /*------------- Favorites logic -----------------*/

  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const storedFavs = localStorage.getItem("favorites");

    if (storedFavs) setFavorites(JSON.parse(storedFavs));
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addToFavorites = (movie) => {
    setFavorites((prev) => [...prev, movie]);
  };

  const removeFromFavorites = (movieId) => {
    setFavorites((prev) => prev.filter((movie) => movie.id !== movieId));
  };

  const isFavorite = (movieId) => {
    return favorites.some((movie) => movie.id === movieId);
  };

  /*------------- Genres -----------------*/
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const genreArray = await getMovieGenres(); // should return an array
        setGenres(genreArray ?? []);
      } catch (e) {
        console.error("Failed to load genres", e);
      }
    };
    fetchGenres();
  }, []);

  const filterByGenre = useCallback(async (genreId) => {
    if (!genreId) return;
    setLoading(true);
    setError(null);
    try {
      const list = await getMoviesByGenre(genreId);
      setMovies(list ?? []);
    } catch (e) {
      console.error(e);
      setError("Failed to filter movies...");
    } finally {
      setLoading(false);
    }
  }, []);

  /*------------- Select a movie -----------------*/

  const [movieDetails, setMovieDetails] = useState(null);

  const getMovie = useCallback(async (movieId) => {
    try {
      setLoading(true);
      setError(null);
      const details = await getMovieByID(movieId);
      setMovieDetails(details);
    } catch (e) {
      console.error(e);
      setError("Failed to load movie details.");
    } finally {
      setLoading(false);
    }
  }, []);

  /*------------- Values to export -----------------*/

  const value = {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    searchQuery,
    setSearchQuery,
    movies,
    loading,
    error,
    loadPopular,
    performSearch,
    genres,
    filterByGenre,
    movieDetails,
    getMovie,
    setMovieDetails,
  };

  return (
    <MovieContext.Provider value={value}>{children}</MovieContext.Provider>
  );
};

export function useMovies() {
  const ctx = useContext(MovieContext);
  if (!ctx) throw new Error("useMovies must be used within MovieProvider");
  return ctx;
}
