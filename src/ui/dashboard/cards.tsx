import styles from './cards.module.css';
import {
  BanknotesIcon,
  ClockIcon,
  UserGroupIcon,
  ShoppingBagIcon,
} from '@heroicons/react/24/outline';
import { lusitana } from '@/ui/fonts';
import { getCardData } from '@/model/data';

const iconMap = {
  banknotes: BanknotesIcon,
  users: UserGroupIcon,
  clock: ClockIcon,
  shoppingBag: ShoppingBagIcon,
};

export default async function CardWrapper() {
  const {
    numberOfRentals,
    numberOfSales,
    numberOfUsers,
    totalPaidTransactions,
  } = await getCardData();

  return (
    <>
      <Card title="Ingresos" value={totalPaidTransactions} icon="banknotes" />
      <Card title="Total alquileres" value={numberOfRentals} icon="clock" />
      <Card title="Total ventas" value={numberOfSales} icon="shoppingBag" />
      <Card
        title="Total usuarios"
        value={numberOfUsers}
        icon="users"
      />
    </>
  );
}

export function Card({
  title,
  value,
  icon,
}: {
  title: string;
  value: number | string;
  icon: keyof typeof iconMap;
}) {
  const Icon = iconMap[icon];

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
