import {
  BanknotesIcon,
  ClockIcon,
  ShoppingBagIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline';
import styles from './summary-card.module.css';

const iconMap = {
  banknotes: BanknotesIcon,
  clock: ClockIcon,
  shoppingBag: ShoppingBagIcon,
  users: UserGroupIcon,
};

type SummaryCardProps = {
  title: string;
  value: number | string;
  icon: keyof typeof iconMap;
};

export default function SummaryCard({ title, value, icon }: SummaryCardProps) {
  const Icon = iconMap[icon];

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <Icon className={styles.icon} aria-hidden="true" />
        <h2 className={styles.title}>{title}</h2>
      </div>
      <p className={styles.value}>{value}</p>
    </div>
  );
}
