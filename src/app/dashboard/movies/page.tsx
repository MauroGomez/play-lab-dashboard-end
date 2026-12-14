import { getMovies } from '@/model/data';
import MoviesView from '@/ui/movies/view';

export default async function MoviesPage({ searchParams }: {
  searchParams: Promise<{ query?: string }>;
}) {
  const { query } = await searchParams;
  const movies = getMovies(query);

  return <MoviesView movies={movies} query={query} />;
}
