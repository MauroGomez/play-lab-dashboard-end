import { PencilIcon, PlusIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import styles from './buttons.module.css';

export function CreateMovie() {
  return (
    <Link href="/dashboard/movies/create" className={styles.createButton}>
      <span>Create Movie</span>
      <PlusIcon className={styles.icon} aria-hidden="true" />
    </Link>
  );
}

export function UpdateMovie({ id }: { id: string }) {
  return (
    <Link href={`/dashboard/movies/${id}/edit`} className={styles.actionButton}>
      <PencilIcon className={styles.icon} aria-hidden="true" />
    </Link>
  );
}
