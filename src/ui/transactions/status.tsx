import styles from './status.module.css';
import { CheckIcon, ClockIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';

export default function TransactionStatus({ status }: { status: string }) {
  return (
    <span
      className={clsx(
        styles.status,
        {
          [styles.pending]: status === 'pending',
          [styles.paid]: status === 'paid',
        },
      )}
    >
      {status === 'pending' ? (
        <>
          Pending
          <ClockIcon className={styles.pendingIcon} />
        </>
      ) : null}
      {status === 'paid' ? (
        <>
          Paid
          <CheckIcon className={styles.paidIcon} />
        </>
      ) : null}
    </span>
  );
}
