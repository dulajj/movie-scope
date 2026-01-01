export function getFavorites() {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem("favorites") || "[]");
}

export function addFavorite(movie) {
  const favorites = getFavorites();
  localStorage.setItem(
    "favorites",
    JSON.stringify([...favorites, movie])
  );
}
