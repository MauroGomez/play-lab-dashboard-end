import { getMovies } from '@/model/data';
import MoviesView from '@/ui/movies/view';

export default async function Page() {
  const movies = await getMovies();

  return (
    <MoviesView movies={movies} />
  );
}

