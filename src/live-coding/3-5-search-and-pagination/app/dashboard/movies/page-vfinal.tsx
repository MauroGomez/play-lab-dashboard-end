import { getMovies, getMoviesPagesUncached } from '@/model/data';
import MoviesView from '@/ui/movies/view';

export default async function Page({ searchParams }: {
  searchParams: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  const { query, page } = await searchParams;
  const currentPage = Number(page) || 1;

  const movies = await getMovies(query, currentPage);
  const totalPages = await getMoviesPagesUncached(query);

  return (
    <MoviesView movies={movies} totalPages={totalPages} />
  );
}
