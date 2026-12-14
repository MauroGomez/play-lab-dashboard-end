import Form from '@/ui/movies/create-form';
import Breadcrumbs from "../breadcrumbs";

export default function CreateMovieView() {
  return (
    <main>
      <Breadcrumbs
        breadcrumbs={[
          { label: 'Movies', href: '/dashboard/movies' },
          {
            label: 'Create Movie',
            href: '/dashboard/movies/create',
            active: true,
          },
        ]}
      />
      <Form />
    </main>
  );
};