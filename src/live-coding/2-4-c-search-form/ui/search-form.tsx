import Form from 'next/form';

export default function SearchForm({ query }: { query: string }) {
  return (
    <Form action="">
      <input name="query" placeholder="Buscar películas" defaultValue={query} />
      <button type="submit">Buscar</button>
    </Form>
  );
}
