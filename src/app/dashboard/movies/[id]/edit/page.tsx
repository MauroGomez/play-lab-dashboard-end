import { getMovie } from '@/model/data';
import { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { can } from '@/lib/authorization';
import EditMovieView from '@/ui/movies/edit-view';

export const metadata: Metadata = {
  title: 'Edit Movie',
};

export default async function Page(props: { params: Promise<{ id: string }> }) {
  if (!(await can('movies:update'))) redirect('/dashboard');

  const params = await props.params;
  const movie = await getMovie(params.id);

  if (!movie) {
    notFound();
  }

  return (
    <EditMovieView movie={movie} />
  );
}
