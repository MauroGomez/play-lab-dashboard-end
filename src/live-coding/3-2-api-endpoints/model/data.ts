import { sql } from '@/lib/db';
import type { Movie, MovieInput } from './definitions';

export async function getMovies(query: string | null = null) {
  const movies = await sql<Movie[]>`
    SELECT
      id,
      title,
      director,
      genre,
      release_year,
      rating,
      duration_minutes,
      purchase_price,
      rental_price,
      status
    FROM movies
    WHERE title ILIKE ${`%${query ?? ''}%`}
    ORDER BY title ASC
  `;

  return movies;
}

export async function updateMovie(id: string, movie: MovieInput) {
  const movies = await sql<Movie[]>`
    UPDATE movies
    SET
      title = ${movie.title},
      director = ${movie.director},
      genre = ${movie.genre},
      release_year = ${movie.release_year},
      rating = ${movie.rating},
      duration_minutes = ${movie.duration_minutes},
      purchase_price = ${movie.purchase_price},
      rental_price = ${movie.rental_price},
      status = ${movie.status}
    WHERE id = ${id}
    RETURNING
      id,
      title,
      director,
      genre,
      release_year,
      rating,
      duration_minutes,
      purchase_price,
      rental_price,
      status
  `;

  return movies[0];
}
