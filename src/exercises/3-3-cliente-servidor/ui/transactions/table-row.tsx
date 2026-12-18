'use client';

import { useId, useState } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import type { TransactionWithMovieDetails } from '../../model/definitions';
import Image from 'next/image';
import Link from 'next/link';
import { PencilIcon } from '@heroicons/react/24/outline';
import DeleteTransactionButton from './delete-button';
import TransactionStatus from '@/ui/transactions/status';
import { formatDateToLocal, formatCurrency } from '@/lib/utils';
import tableStyles from './table.module.css';
import styles from './table-row.module.css';

// The table queries data on the server; each row owns its expansion state.
export default function TableRow({
  transaction,
  canUpdate,
  canDelete,
}: {
  transaction: TransactionWithMovieDetails;
  canUpdate: boolean;
  canDelete: boolean;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const detailsId = useId();

  const button = (
    <button
      type="button"
      className={styles.toggle}
      aria-expanded={isExpanded}
      aria-controls={detailsId}
      aria-label={`${isExpanded ? 'Hide' : 'Show'} movie details for ${transaction.movie_title}`}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <ChevronDownIcon className={styles.chevron} aria-hidden="true" />
    </button>
  );

  const details = (
    <section id={detailsId} hidden={!isExpanded} className={styles.details} aria-label={`Movie details for ${transaction.movie_title}`}>
      <h3 className={styles.title}>{transaction.movie_title}</h3>
      <dl className={styles.fields}>
        <div><dt>Director</dt><dd>{transaction.director}</dd></div>
        <div><dt>Release year</dt><dd>{transaction.release_year}</dd></div>
        <div><dt>Duration</dt><dd>{transaction.duration_minutes} min</dd></div>
        <div><dt>Genre</dt><dd>{transaction.genre}</dd></div>
      </dl>
    </section>
  );


  return (
    <>
      <tr className={tableStyles.row}>
        <td className={tableStyles.userCell}>
          <div className={tableStyles.userInfo}>
            <Image
              src={transaction.image_url}
              className={tableStyles.avatar}
              width={28}
              height={28}
              alt={`${transaction.name}'s profile picture`}
            />
            <p>{transaction.name}</p>
          </div>
        </td>
        <td className={tableStyles.cell}>
          {transaction.email}
        </td>
        <td className={tableStyles.cell}>
          {transaction.movie_title}
        </td>
        <td className={tableStyles.typeCell}>
          {transaction.type}
        </td>
        <td className={tableStyles.cell}>
          {formatCurrency(transaction.amount)}
        </td>
        <td className={tableStyles.cell}>
          {formatDateToLocal(transaction.date)}
        </td>
        <td className={tableStyles.cell}>
          <TransactionStatus status={transaction.status} />
        </td>
        <td className={tableStyles.userCell}>
          <div className={tableStyles.tableActions}>
            {canUpdate && <Link href={`/dashboard/transactions/${transaction.id}/edit`} className={styles.actionButton}>
              <PencilIcon className={styles.controlIcon} /> Edit
            </Link>}
            {canDelete && <DeleteTransactionButton id={transaction.id} />}
          </div>
        </td>
        <td className={tableStyles.cell}>{button}</td>
      </tr>
      <tr hidden={!isExpanded} className={styles.detailsRow}>
        <td colSpan={9}>{details}</td>
      </tr>
    </>
  );
}
