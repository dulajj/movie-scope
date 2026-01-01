import Link from "next/link";
import FavoriteButton from "./FavoriteButton";

export default function MovieCard({ movie }) {
  return (
    <div className="card">
      <h3>{movie.title}</h3>
      <Link href={`/movies/${movie.id}`}>View Details</Link>
      <FavoriteButton movie={movie} />
    </div>
  );
}
