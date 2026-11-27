import { getMovies } from '@/model/data';
import Header from '@/ui/header';
import styles from "./page.module.css";
import MoviesTable from '@/ui/movies/table';
import Search from '@/ui/search';
import { CreateMovie } from '@/ui/movies/buttons';

export default function MoviesPage() {
  const movies = getMovies();
  return (
    <div className={styles.container}>
      <Header title="Movies" />
      <div className={styles.toolbar}>
        <Search placeholder="Search movies..." />
        <CreateMovie />
      </div>
      <MoviesTable movies={movies} />
    </div>
  );
};