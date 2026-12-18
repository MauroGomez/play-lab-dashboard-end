import { EditLink } from '@/ui/buttons';
import DeleteTransactionButton from './delete-button';
import styles from './table.module.css';
import Image from 'next/image';
import TransactionStatus from '@/ui/transactions/status';
import { formatDateToLocal, formatCurrency } from '@/lib/utils';
import { getTransactions } from '@/model/data';
import { can } from '@/lib/authorization';

export default async function TransactionsTable({
  query,
  currentPage,
}: {
  query: string;
  currentPage: number;
}) {
  const canUpdate = await can('transactions:update');
  const canDelete = await can('transactions:delete');
  const transactions = await getTransactions(query, currentPage);

  return (
    <div className={styles.root}>
      <div className={styles.container}>
        <div className={styles.surface}>
          <div className={styles.mobileList}>
            {transactions?.map((transaction) => (
              <div
                key={transaction.id}
                className={styles.mobileCard}
              >
                <div className={styles.mobileHeader}>
                  <div>
                    <div className={styles.mobileUser}>
                      <Image
                        src={transaction.image_url}
                        className={styles.mobileAvatar}
                        width={28}
                        height={28}
                        alt={`${transaction.name}'s profile picture`}
                      />
                      <p>{transaction.name}</p>
                    </div>
                    <p className={styles.mobileEmail}>{transaction.email}</p>
                    <p className={styles.mobileMovieTitle}>
                      {transaction.movie_title}
                    </p>
                    <p className={styles.mobileType}>
                      {transaction.type}
                    </p>
                  </div>
                  <TransactionStatus status={transaction.status} />
                </div>
                <div className={styles.mobileDetails}>
                  <div>
                    <p className={styles.amount}>
                      {formatCurrency(transaction.amount)}
                    </p>
                    <p>{formatDateToLocal(transaction.date)}</p>
                  </div>
                  <div className={styles.actions}>
                    {canUpdate &&
                      <EditLink href={`/dashboard/transactions/${transaction.id}/edit`} aria-label={`Edit ${transaction.movie_title}`} />}
                    {canDelete &&
                      <DeleteTransactionButton id={transaction.id} title={transaction.movie_title} />}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <table className={styles.table}>
            <thead className={styles.tableHead}>
              <tr>
                <th scope="col" className={styles.userHeader}>
                  User
                </th>
                <th scope="col" className={styles.header}>
                  Email
                </th>
                <th scope="col" className={styles.header}>
                  Movie
                </th>
                <th scope="col" className={styles.header}>
                  Type
                </th>
                <th scope="col" className={styles.header}>
                  Amount
                </th>
                <th scope="col" className={styles.header}>
                  Date
                </th>
                <th scope="col" className={styles.header}>
                  Status
                </th>
                <th scope="col" className={styles.actionsHeader}>
                  <span className={styles.srOnly}>Edit</span>
                </th>
              </tr>
            </thead>
            <tbody className={styles.tableBody}>
              {transactions?.map((transaction) => (
                <tr
                  key={transaction.id}
                  className={styles.row}
                >
                  <td className={styles.userCell}>
                    <div className={styles.userInfo}>
                      <Image
                        src={transaction.image_url}
                        className={styles.avatar}
                        width={28}
                        height={28}
                        alt={`${transaction.name}'s profile picture`}
                      />
                      <p>{transaction.name}</p>
                    </div>
                  </td>
                  <td className={styles.cell}>
                    {transaction.email}
                  </td>
                  <td className={styles.cell}>
                    {transaction.movie_title}
                  </td>
                  <td className={styles.typeCell}>
                    {transaction.type}
                  </td>
                  <td className={styles.cell}>
                    {formatCurrency(transaction.amount)}
                  </td>
                  <td className={styles.cell}>
                    {formatDateToLocal(transaction.date)}
                  </td>
                  <td className={styles.cell}>
                    <TransactionStatus status={transaction.status} />
                  </td>
                  <td className={styles.userCell}>
                    <div className={styles.tableActions}>
                      {canUpdate && (
                        <EditLink href={`/dashboard/transactions/${transaction.id}/edit`} aria-label={`Edit ${transaction.movie_title}`} />
                      )}
                      {canDelete && (
                        <DeleteTransactionButton id={transaction.id} title={transaction.movie_title} />
                      )}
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
