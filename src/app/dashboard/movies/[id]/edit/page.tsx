import { getMovie } from '@/model/data';
import EditMovieView from '@/ui/movies/edit-view';

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const movie = getMovie(id);

  if (!movie) {
    return <p>Película no encontrada.</p>;
  }

  return <EditMovieView movie={movie} />;
};
