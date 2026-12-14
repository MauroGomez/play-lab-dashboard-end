import Form from 'next/form';

export default function SearchForm({
  query,
  placeholder,
}: {
  query?: string;
  placeholder: string;
}) {
  return (
    <Form action="">
      <input name="query" placeholder={placeholder} defaultValue={query} />
      <button type="submit">Buscar</button>
    </Form>
  );
}
