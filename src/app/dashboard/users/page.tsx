import { getUsers } from '@/model/data';
import UsersView from '@/ui/users/view';
import { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { can } from '@/lib/authorization';

export const metadata: Metadata = {
  title: 'Users',
};

export default async function Page(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  if (!(await can('users:read'))) redirect('/dashboard');

  const searchParams = await props.searchParams;
  const query = searchParams?.query || '';

  const users = await getUsers(query);

  return (
    <UsersView users={users} />
  );
}
