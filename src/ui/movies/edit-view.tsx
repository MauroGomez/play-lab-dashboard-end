import { Movie } from "@/model/definitions";
import Form from '@/ui/movies/edit-form';
import Breadcrumbs from "../breadcrumbs";

export default function EditMovieView({ movie }: { movie: Movie }) {
    return (
        <main>
            <Breadcrumbs
                breadcrumbs={[
                    { label: 'Movies', href: '/dashboard/movies' },
                    {
                        label: 'Edit Movie',
                        href: `/dashboard/movies/${movie.id}/edit`,
                        active: true,
                    },
                ]}
            />
            <Form movie={movie} />
        </main>
    );
};