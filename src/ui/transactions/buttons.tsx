import styles from './buttons.module.css';
import { PencilIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import { deleteTransaction } from '@/lib/actions';

export function CreateTransaction() {
  return (
    <Link
      href="/dashboard/transactions/create"
      className={styles.createButton}
    >
      <span className={styles.createLabel}>Create Transaction</span>{' '}
      <PlusIcon className={styles.createIcon} />
    </Link>
  );
}

export function UpdateTransaction({ id }: { id: string }) {
  return (
    <Link
      href={`/dashboard/transactions/${id}/edit`}
      className={styles.actionButton}
    >
      <PencilIcon className={styles.actionIcon} />
    </Link>
  );
}

export function DeleteTransaction({ id }: { id: string }) {
  const deleteTransactionWithId = deleteTransaction.bind(null, id);

  return (
    <form action={deleteTransactionWithId}>
      <button type="submit" className={styles.actionButton}>
        <span className={styles.srOnly}>Delete</span>
        <TrashIcon className={styles.actionIcon} />
      </button>
    </form>
  );
}
