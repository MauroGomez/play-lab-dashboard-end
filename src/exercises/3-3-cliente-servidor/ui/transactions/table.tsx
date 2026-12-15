import styles from './table.module.css';
import { getFilteredTransactions } from '../../model/data';
import TableRow from './table-row';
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
  const transactions = await getFilteredTransactions(query, currentPage);

  return (
    <div className={styles.root}>
      <div className={styles.container}>
        <div className={styles.surface}>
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
                <th scope="col" className={styles.header}>
                  <span className={styles.srOnly}>Movie details</span>
                </th>
              </tr>
            </thead>
            <tbody className={styles.tableBody}>
              {transactions?.map((transaction) => (
                <TableRow key={transaction.id} transaction={transaction}
                  canUpdate={canUpdate} canDelete={canDelete} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
