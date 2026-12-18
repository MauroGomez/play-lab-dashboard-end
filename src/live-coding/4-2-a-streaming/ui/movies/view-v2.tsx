import { lusitana } from "@/ui/fonts";
import { CreateLink } from '@/ui/buttons';
import MoviesTable from "@/ui/movies/table";
import Search from "@/ui/search";
import styles from "./view.module.css";
import Pagination from "@/ui/pagination";
import { Suspense } from "react";
import { MoviesTableSkeleton } from "@/ui/skeletons";

export default function MoviesView({ query, currentPage, totalPages }: { query: string; currentPage: number; totalPages: number }) {
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={`${lusitana.className} ${styles.title}`}>Movies</h1>
            </div>
            <div className={styles.toolbar}>
                <Search placeholder="Search movies..." />
                <CreateLink href="/dashboard/movies/create">Create Movie</CreateLink>
            </div>
            <Suspense fallback={<MoviesTableSkeleton/>}>
                <MoviesTable query={query} currentPage={currentPage} />
            </Suspense>
            <div className={styles.pagination}>
                <Pagination totalPages={totalPages} />
            </div>
        </div>
    );
}
