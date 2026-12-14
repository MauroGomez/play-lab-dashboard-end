export default function CreateMovieForm() {
  return (
    <form>
      <div>
        <label htmlFor="title">Título</label>
        <input id="title" name="title" type="text" />
      </div>
      <div>
        <label htmlFor="year">Año</label>
        <input id="year" name="year" type="number" />
      </div>
      <button type="button">Crear película</button>
    </form>
  );
}
