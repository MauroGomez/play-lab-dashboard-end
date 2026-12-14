import { Movie } from '@/model/definitions';
import styles from './table.module.css';
import { UpdateMovie } from './buttons';

export default function MoviesTable({ movies }: { movies: Movie[] }) {
  return (
    <div className={styles.root}>
      <div className={styles.container}>
        <div className={styles.surface}>
          <table className={styles.table}>
            <thead className={styles.tableHead}>
              <tr>
                <th scope="col" className={styles.titleHeader}>Title</th>
                <th scope="col" className={styles.header}>Year</th>
                <th scope="col" className={styles.actionsHeader}>Actions</th>
              </tr>
            </thead>
            <tbody className={styles.tableBody}>
              {movies.map((movie) => (
                <tr key={movie.id} className={styles.row}>
                  <td className={styles.titleCell}>{movie.title}</td>
                  <td className={styles.cell}>{movie.release_year}</td>
                  <td className={styles.actionsCell}>
                    <div className={styles.tableActions}>
                      <UpdateMovie id={movie.id} />
                      <button type="button" aria-label={`Delete ${movie.title}`}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
