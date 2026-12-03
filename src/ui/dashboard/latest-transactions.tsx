import styles from './latest-transactions.module.css';
import { ArrowPathIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import Image from 'next/image';
import { lusitana } from '@/ui/fonts';
import { getLatestTransactions } from '@/model/data';

export default async function LatestTransactions() {
  const latestTransactions = await getLatestTransactions();

  return (
    <div className={styles.panel}>
      <h2 className={`${lusitana.className} ${styles.title}`}>
        Latest Purchases &amp; Rentals
      </h2>
      <div className={styles.surface}>
        <div className={styles.list}>
          {latestTransactions.map((transaction, i) => {
            return (
              <div
                key={transaction.id}
                className={clsx(
                  styles.transaction,
                  {
                    [styles.separator]: i !== 0,
                  },
                )}
              >
                <div className={styles.userInfo}>
                  <Image
                    src={transaction.image_url}
                    alt={`${transaction.name}'s profile picture`}
                    className={styles.avatar}
                    width={32}
                    height={32}
                  />
                  <div className={styles.userDetails}>
                    <p className={styles.customerName}>
                      {transaction.name}
                    </p>
                    <p className={styles.email}>
                      {transaction.email}
                    </p>
                  </div>
                </div>
                <p
                  className={`${lusitana.className} ${styles.amount}`}
                >
                  {transaction.amount}
                </p>
              </div>
            );
          })}
        </div>
        <div className={styles.footer}>
          <ArrowPathIcon className={styles.icon} />
          <h3 className={styles.caption}>Updated just now</h3>
        </div>
      </div>
    </div>
  );
}
