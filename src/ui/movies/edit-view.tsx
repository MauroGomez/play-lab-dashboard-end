import { Movie } from '@/model/definitions';
import Header from '@/ui/header';
import EditMovieForm from './edit-form';

export default function EditMovieView({ movie }: { movie: Movie }) {
  return (
    <div>
      <Header title={`Editar película ${movie.id}`} />
      <EditMovieForm movie={movie} />
    </div>
  );
}
