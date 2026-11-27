import { getMovies } from '@/model/data';
import Header from '@/ui/header';
import styles from "./page.module.css";
 
export default function MoviesPage() {
  const movies = getMovies();  
  return (
    <div className={styles.container}>
      <Header title="Movies" />
      <div>
      {movies.map((movie) => (
        <div key={movie.id}>
          {movie.title} ({movie.year})
        </div>
      ))}
      </div>
    </div>
  );
};