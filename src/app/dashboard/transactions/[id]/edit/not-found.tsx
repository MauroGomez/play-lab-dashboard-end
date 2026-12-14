import styles from './not-found.module.css';
import Link from 'next/link';
import { FaceFrownIcon } from '@heroicons/react/24/outline';

export default function NotFound() {
  return (
    <main className={styles.main}>
      <FaceFrownIcon className={styles.icon} />
      <h2 className={styles.heading}>404 Not Found</h2>
      <p>Could not find the requested transaction.</p>
      <Link
        href="/dashboard/transactions"
        className={styles.link}
      >
        Go Back
      </Link>
    </main>
  );
}
