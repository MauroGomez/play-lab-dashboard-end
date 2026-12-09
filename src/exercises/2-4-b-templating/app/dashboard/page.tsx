import Header from '@/ui/header';
import { getSummaryData, getRevenue, getLatestTransactions } from '../../model/data';
import SummaryCard from '../../ui/dashboard/summary-card';
import RevenueChart from '../../ui/dashboard/revenue-chart';
import LatestTransactions from '../../ui/dashboard/latest-transactions';
import styles from './page.module.css';

export default function HomePage() {
  const {
    numberOfUsers,
    numberOfRentals,
    numberOfSales,
    totalPaidTransactions,
  } = getSummaryData();
  const revenue = getRevenue();
  const transactions = getLatestTransactions();

  return (
    <main>
      <Header title="Resumen" />
      <div className={styles.cards}>
        <SummaryCard title="Ingresos" value={totalPaidTransactions} icon="banknotes" />
        <SummaryCard title="Total alquileres" value={numberOfRentals} icon="clock" />
        <SummaryCard title="Total ventas" value={numberOfSales} icon="shoppingBag" />
        <SummaryCard title="Total usuarios" value={numberOfUsers} icon="users" />
      </div>
      <div className={styles.charts}>
        <RevenueChart revenue={revenue} />
        <LatestTransactions transactions={transactions} />
      </div>
    </main>
  );
}
