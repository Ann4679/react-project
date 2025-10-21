import "../css/Favorites.css";
import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../components/MovieCard";

function Favorites() {
  const { favorites } = useMovieContext();

  //Enhanced debugging
  console.log("=== FAVORITES DEBUG ===");
  console.log("Favorites:", favorites);
  console.log("Array length:", favorites?.length);
  console.log("Is array?", Array.isArray(favorites));
  console.log("First item:", favorites?.[0]);
  console.log("=== END DEBUG ===");

  if (favorites) {
    return (
      <div className="favorites">
        <h2>Your Favorites ({favorites.lenght})</h2>
        <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="favorites-empty">
      <h2>No Favorite Movies Yet</h2>
      <p>Add movies to your favorites to see them here.</p>
      {/* Show what's actually in favorites for debugging */}
      <small> {JSON.stringify(favorites)}</small>
    </div>
  );
}

export default Favorites;
