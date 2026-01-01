"use client";

import { useEffect, useState } from "react";
import { getFavorites } from "@/lib/favorites";
import MovieList from "@/components/MovieList";

export default function FavoritesPage() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    setMovies(getFavorites());
  }, []);

  return (
    <main>
      <h1>❤️ Favorites</h1>
      <MovieList movies={movies} />
    </main>
  );
}
