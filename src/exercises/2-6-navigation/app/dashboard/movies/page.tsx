import { getMovies } from '@/model/data';
import Header from '@/ui/header';
import SearchForm from '@/ui/search-form';
import MoviesTable from '@/ui/movies/table';
import { CreateMovie } from '@/ui/movies/buttons';
import styles from './page.module.css';

export default async function MoviesPage({ searchParams }: {
  searchParams: Promise<{ query?: string }>;
}) {
  const { query } = await searchParams;
  const movies = getMovies(query);

  return (
    <div className={styles.container}>
      <Header title="Movies" />
      <div className={styles.toolbar}>
        <SearchForm query={query} placeholder="Search movies..." />
        <CreateMovie />
      </div>
      <MoviesTable movies={movies} />
    </div>
  );
}
