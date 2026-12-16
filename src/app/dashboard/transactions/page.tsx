import TransactionsView from '@/ui/transactions/view';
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

  return (
    <TransactionsView query={query} currentPage={currentPage} totalPages={totalPages} />
  );
}
