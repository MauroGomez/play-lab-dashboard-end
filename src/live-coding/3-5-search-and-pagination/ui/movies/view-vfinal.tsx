import { Movie } from "@/model/definitions";
import { lusitana } from "@/ui/fonts";
import Link from 'next/link';
import { PlusIcon } from '@heroicons/react/24/outline';
import MoviesTable from "@/ui/movies/table";
import Search from "@/ui/search";
import styles from "./view.module.css";
import Pagination from "@/ui/pagination";

export default function MoviesView({ movies, totalPages }: { movies: Movie[]; totalPages: number }) {
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={`${lusitana.className} ${styles.title}`}>Movies</h1>
            </div>
            <div className={styles.toolbar}>
                <Search placeholder="Search movies..." />
                <Link href="/dashboard/movies/create" className={styles.createLink}>
                    Create Movie <PlusIcon className={styles.controlIcon} />
                </Link>
            </div>
            <MoviesTable movies={movies} />
            <div className={styles.pagination}>
                <Pagination totalPages={totalPages} />
            </div>
        </div>
    );
}
