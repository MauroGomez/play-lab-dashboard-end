import { Movie } from '@/model/definitions';
import Header from '@/ui/header';
import SearchForm from '@/ui/search-form';
import MoviesTable from '@/ui/movies/table';
import { CreateMovie } from '@/ui/movies/buttons';
import styles from './view.module.css';

export default function MoviesView({ movies, query }: { movies: Movie[]; query?: string }) {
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
