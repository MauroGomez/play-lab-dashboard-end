import { getMovies } from '@/model/data';
import Header from '@/ui/header';
import SearchForm from '@/ui/search-form';
import styles from './page.module.css';
 
export default async function MoviesPage({ searchParams }: {
  searchParams: Promise<{ query?: string }>;
}) {
  const { query } = await searchParams;
  const movies = getMovies(query);
 
  return (
    <div className={styles.container}>
      <Header title="Movies" />
      <SearchForm query={query} />
      <div className={styles.list}>
        {movies.map((movie) => (
          <div key={movie.id} className={styles.movie}>
            {movie.title} ({movie.release_year})
          </div>
        ))}
      </div>
    </div>
  );
}