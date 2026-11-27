import { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { can } from '@/lib/authorization';
import CreateMovieView from '@/ui/movies/create-view';

export const metadata: Metadata = {
  title: 'Create Movie',
};

export default async function Page() {
  if (!(await can('movies:create'))) redirect('/dashboard');

  return (
    <CreateMovieView/>
  );
}
