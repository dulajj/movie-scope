import { searchMovies } from "@/lib/tmdb";
import MovieList from "@/components/MovieList";
import SearchBar from "@/components/SearchBar";

export default async function Home({ searchParams }) {
  const params = await searchParams;   // 👈 FIX
  const query = params?.q;

  const data = await searchMovies(query);

  return (
    <main>
      <h1>🎬 MovieScope</h1>
      <SearchBar />
      <MovieList movies={data.results || []} />
    </main>
  );
}
