import { getMovieDetails } from "@/lib/tmdb";

export default async function MoviePage({ params }) {
  const movie = await getMovieDetails(params.id);

  return (
  <main>
  <h1>{movie.title}</h1>
  <p>{movie.overview}</p>
  <p>Release Date: {movie.release_date}</p>
  </main>
  );
}
