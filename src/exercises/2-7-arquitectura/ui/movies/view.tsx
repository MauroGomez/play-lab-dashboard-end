import { Movie } from '@/model/definitions';
import Header from '@/ui/header';
import styles from "./page.module.css";
import MoviesTable from '@/ui/movies/table';
import Search from '@/ui/search';
import Link from 'next/link';
import { PlusIcon } from '@heroicons/react/24/outline';
 
export default function MoviesView({ movies }: { movies: Movie[] }) {  
  return (
    <div className={styles.container}>
      <Header title="Movies" />
      <div className={styles.toolbar}>
        <Search placeholder="Search movies..." />
        <Link href="/dashboard/movies/create" className={styles.createLink}>
          Create Movie <PlusIcon className={styles.controlIcon} />
        </Link>
      </div>
      <MoviesTable movies={movies} />
    </div>
  );    
};