/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useContext, useEffect } from "react";

const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext);

export const MovieProvider = ({ children }) => {
  const [favourites, setFavourites] = useState([]);

  useEffect(() => {
    const storedFavs = localStorage.getItem("favourites");
    if (storedFavs) {
      setFavourites(JSON.parse(storedFavs));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  const addToFavorites = (movies) => {
    setFavourites((prevFavs) => [...prevFavs, movies]);
  };

  const removeFromFavorites = (movieId) => {
    setFavourites((prevFavs) =>
      prevFavs.filter((movie) => movie.id !== movieId)
    );
  };

  const isFavorite = (movieId) => {
    return favourites.some((movie) => movie.id === movieId);
  };

  return (
    <MovieContext.Provider
      value={{ isFavorite, addToFavorites, removeFromFavorites }}
    >
      {children}
    </MovieContext.Provider>
  );
};
