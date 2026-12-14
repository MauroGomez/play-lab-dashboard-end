import styles from './page.module.css';
import Pagination from '@/ui/pagination';
import Search from '@/ui/search';
import Table from '@/ui/transactions/table';
import { CreateTransaction } from '@/ui/transactions/buttons';
import { lusitana } from '@/ui/fonts';
import { TransactionsTableSkeleton } from '@/ui/skeletons';
import { Suspense } from 'react';
import { getTransactionsPages } from '@/model/data';
import { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { can } from '@/lib/authorization';

export const metadata: Metadata = {
  title: 'Purchases & Rentals',
};

export default async function Page(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  if (!(await can('transactions:read'))) redirect('/dashboard');

  const searchParams = await props.searchParams;
  const query = searchParams?.query || '';
  const currentPage = Number(searchParams?.page) || 1;

  const totalPages = await getTransactionsPages(query);
  const canCreate = await can('transactions:create');

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={`${lusitana.className} ${styles.title}`}>Purchases &amp; Rentals</h1>
      </div>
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
