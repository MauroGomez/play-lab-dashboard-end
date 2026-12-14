import { getMovies } from '@/model/data';
import Header from '@/ui/header';
import SearchForm from '../ui/search-form';

export default async function MoviesPage({ searchParams }: any) {
  const { query } = await searchParams;
  const movies = getMovies(query);
  return (
    <div>
      <Header title="Movies" />
      <SearchForm query={query} />
      <div>
        {movies.map((movie) => (
          <div key={movie.id}>
            {movie.title} ({movie.release_year})
          </div>
        ))}
      </div>
    </div>
  );
};
