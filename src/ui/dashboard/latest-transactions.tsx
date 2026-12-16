import Image from 'next/image';
import { ArrowPathIcon } from '@heroicons/react/24/outline';
import { getLatestTransactions } from '@/model/data';
import { formatCurrency } from '@/lib/utils';
import styles from './latest-transactions.module.css';

export default async function LatestTransactions() {
  const transactions = await getLatestTransactions();

  return (
    <section className={styles.panel}>
      <h2 className={styles.title}>Últimas ventas y alquileres</h2>
      <div className={styles.surface}>
        <ul className={styles.list}>
          {transactions.map((transaction) => (
            <li key={transaction.id} className={styles.transaction}>
              <div className={styles.userInfo}>
                <Image
                  src={transaction.image_url}
                  alt={`Foto de perfil de ${transaction.name}`}
                  width={32}
                  height={32}
                  className={styles.avatar}
                />
                <div className={styles.userDetails}>
                  <p className={styles.name}>{transaction.name}</p>
                  <p className={styles.email}>{transaction.email}</p>
                </div>
              </div>
              <p className={styles.amount}>{formatCurrency(transaction.amount)}</p>
            </li>
          ))}
        </ul>
        <div className={styles.footer}>
          <ArrowPathIcon className={styles.icon} aria-hidden="true" />
          <p>Actualizado hace un momento</p>
        </div>
      </div>
    </section>
  );
}
