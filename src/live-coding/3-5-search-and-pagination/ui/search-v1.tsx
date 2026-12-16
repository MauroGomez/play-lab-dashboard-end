import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import styles from './search.module.css';

export default function Search({ placeholder }: { placeholder: string }) {
  return (
    <div className={styles.container}>
      <input
        className={styles.input}
        placeholder={placeholder}
      />
      <MagnifyingGlassIcon className={styles.icon} />
    </div>
  );
}
