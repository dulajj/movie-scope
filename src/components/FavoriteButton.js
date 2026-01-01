"use client";

import { addFavorite } from "@/lib/favorites";

export default function FavoriteButton({ movie }) {
  return <button onClick={() => addFavorite(movie)}>❤️ Favorite</button>;
}
