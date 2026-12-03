import styles from './page.module.css';
import CardWrapper from '@/ui/dashboard/cards';
import RevenueChart from '@/ui/dashboard/revenue-chart';
import LatestTransactions from '@/ui/dashboard/latest-transactions';
import { lusitana } from '@/ui/fonts';
import { Suspense } from 'react';
import {
  RevenueChartSkeleton,
  LatestTransactionsSkeleton,
  CardsSkeleton,
} from '@/ui/skeletons';

export default async function Page() {
  return (
    <main>
      <h1 className={`${lusitana.className} ${styles.title}`}>
        Dashboard
      </h1>
      <div className={styles.cards}>
        <Suspense fallback={<CardsSkeleton />}>
          <CardWrapper />
        </Suspense>
      </div>
      <div className={styles.charts}>
        <Suspense fallback={<RevenueChartSkeleton />}>
          <RevenueChart />
        </Suspense>
        <Suspense fallback={<LatestTransactionsSkeleton />}>
          <LatestTransactions />
        </Suspense>
      </div>
    </main>
  );
}
