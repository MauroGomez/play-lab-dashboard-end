import styles from './table.module.css';
import Image from 'next/image';
import { lusitana } from '@/ui/fonts';
import Search from '@/ui/search';
import { UsersTableType } from '@/model/definitions';
import { formatCurrency } from '@/lib/utils';

export default async function UsersTable({
  users,
}: {
  users: UsersTableType[];
}) {
  return (
    <div className={styles.page}>
      <h1 className={`${lusitana.className} ${styles.title}`}>
        Users
      </h1>
      <Search placeholder="Search users..." />
      <div className={styles.root}>
        <div className={styles.scrollContainer}>
          <div className={styles.container}>
            <div className={styles.surface}>
              <div className={styles.mobileList}>
                {users?.map((user) => (
                  <div
                    key={user.id}
                    className={styles.mobileCard}
                  >
                    <div className={styles.mobileHeader}>
                      <div>
                        <div className={styles.mobileIdentity}>
                          <div className={styles.userInfo}>
                            <Image
                              src={user.image_url}
                              className={styles.avatar}
                              alt={`${user.name}'s profile picture`}
                              width={28}
                              height={28}
                            />
                            <p>{user.name}</p>
                          </div>
                        </div>
                        <p className={styles.mobileEmail}>
                          {user.email}
                        </p>
                      </div>
                    </div>
                    <div className={styles.mobileDetails}>
                      <div className={styles.mobileMetadata}>
                        <p className={styles.metadataLabel}>Pending</p>
                        <p className={styles.metadataValue}>{formatCurrency(user.total_pending)}</p>
                      </div>
                      <div className={styles.mobileMetadata}>
                        <p className={styles.metadataLabel}>Paid</p>
                        <p className={styles.metadataValue}>{formatCurrency(user.total_paid)}</p>
                      </div>
                    </div>
                    <div className={styles.mobileTransactions}>
                      <p>{user.total_transactions} transactions</p>
                    </div>
                  </div>
                ))}
              </div>
              <table className={styles.table}>
                <thead className={styles.tableHead}>
                  <tr>
                    <th scope="col" className={styles.nameHeader}>
                      Name
                    </th>
                    <th scope="col" className={styles.header}>
                      Email
                    </th>
                    <th scope="col" className={styles.header}>
                      Total Transactions
                    </th>
                    <th scope="col" className={styles.header}>
                      Total Pending
                    </th>
                    <th scope="col" className={styles.paidHeader}>
                      Total Paid
                    </th>
                  </tr>
                </thead>

                <tbody className={styles.tableBody}>
                  {users.map((user) => (
                    <tr key={user.id} className={styles.row}>
                      <td className={styles.nameCell}>
                        <div className={styles.userInfo}>
                          <Image
                            src={user.image_url}
                            className={styles.avatar}
                            alt={`${user.name}'s profile picture`}
                            width={28}
                            height={28}
                          />
                          <p>{user.name}</p>
                        </div>
                      </td>
                      <td className={styles.cell}>
                        {user.email}
                      </td>
                      <td className={styles.cell}>
                        {user.total_transactions}
                      </td>
                      <td className={styles.cell}>
                        {formatCurrency(user.total_pending)}
                      </td>
                      <td className={styles.paidCell}>
                        {formatCurrency(user.total_paid)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
