import { useState } from "react";
import "../css/FilterGroup.css";
import { useMovies } from "../context/MovieContext";
import { getMoviesByGenre } from "../services/api";

function FilterGroup({ title, filters = [] }) {
  const { filterByGenre, loading } = useMovies();
  const [selected, setSelected] = useState(null);

  const handleFilterClick = async (genreId) => {
    setSelected(genreId);
    await filterByGenre(genreId);
  };

  return (
    <div className="filter">
      <div className="filter-list">
        {filters.map((item) => (
          <button
            className={`filter-btn ${selected === item.id ? "active" : ""}`}
            onClick={() => handleFilterClick(item.id)}
            key={item.id}
            type="button"
            disabled={loading}
          >
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default FilterGroup;
