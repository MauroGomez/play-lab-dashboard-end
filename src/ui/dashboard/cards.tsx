import styles from './cards.module.css';
import {
  BanknotesIcon,
  ClockIcon,
  UserGroupIcon,
  InboxIcon,
} from '@heroicons/react/24/outline';
import { lusitana } from '@/ui/fonts';
import { getCardData } from '@/model/data';

const iconMap = {
  collected: BanknotesIcon,
  users: UserGroupIcon,
  pending: ClockIcon,
  transactions: InboxIcon,
};

export default async function CardWrapper() {
  const {
    numberOfTransactions,
    numberOfUsers,
    totalPaidTransactions,
    totalPendingTransactions,
  } = await getCardData();

  return (
    <>
      <Card title="Collected" value={totalPaidTransactions} type="collected" />
      <Card title="Pending" value={totalPendingTransactions} type="pending" />
      <Card title="Total Transactions" value={numberOfTransactions} type="transactions" />
      <Card
        title="Total Users"
        value={numberOfUsers}
        type="users"
      />
    </>
  );
}

export function Card({
  title,
  value,
  type,
}: {
  title: string;
  value: number | string;
  type: 'transactions' | 'users' | 'pending' | 'collected';
}) {
  const Icon = iconMap[type];

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        {Icon ? <Icon className={styles.icon} /> : null}
        <h3 className={styles.title}>{title}</h3>
      </div>
      <p
        className={`${lusitana.className} ${styles.value}`}
      >
        {value}
      </p>
    </div>
  );
}
