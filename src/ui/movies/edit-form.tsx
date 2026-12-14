import { Movie } from '@/model/definitions';

export default function EditMovieForm({ movie }: { movie: Movie }) {
  return (
    <form>
      <div>
        <label htmlFor="title">Título</label>
        <input id="title" name="title" type="text" defaultValue={movie.title} />
      </div>
      <div>
        <label htmlFor="year">Año</label>
        <input id="year" name="year" type="number" defaultValue={movie.year} />
      </div>
      <button type="button">Editar película</button>
    </form>
  );
}
