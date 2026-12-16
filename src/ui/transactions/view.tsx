import styles from './view.module.css';
import Pagination from '@/ui/pagination';
import Search from '@/ui/search';
import Table from '@/exercises/3-3-cliente-servidor/ui/transactions/table';
import { CreateTransaction } from '@/ui/transactions/buttons';
import Header from '@/ui/header';
import { TransactionsTableSkeleton } from '@/ui/skeletons';
import { Suspense } from 'react';
import { can } from '@/lib/authorization';

export default async function TransactionsView({
  query,
  currentPage,
  totalPages,
}: {
  query: string;
  currentPage: number;
  totalPages: number;
}) {
  const canCreate = await can('transactions:create');

  return (
    <div className={styles.container}>
      <Header title="Purchases & Rentals" />
      <div className={styles.toolbar}>
        <Search placeholder="Search purchases and rentals..." />
        {canCreate && <CreateTransaction />}
      </div>
      <Suspense key={query + currentPage} fallback={<TransactionsTableSkeleton />}>
        <Table query={query} currentPage={currentPage} />
      </Suspense>
      <div className={styles.pagination}>
        <Pagination totalPages={totalPages} />
      </div>
    </div>
  );
}
