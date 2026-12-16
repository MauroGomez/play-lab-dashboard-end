import { sql } from '@/lib/db';
import type { Movie, MovieInput, Transaction, TransactionInput } from './definitions';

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

export async function getMovie(id: string) {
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
    WHERE id = ${id}
  `;

  return movies[0];
}

export async function createMovie(movie: MovieInput) {
  const movies = await sql<Movie[]>`
    INSERT INTO movies (
      title,
      director,
      genre,
      release_year,
      rating,
      duration_minutes,
      purchase_price,
      rental_price,
      status
    )
    VALUES (
      ${movie.title},
      ${movie.director},
      ${movie.genre},
      ${movie.release_year},
      ${movie.rating},
      ${movie.duration_minutes},
      ${movie.purchase_price},
      ${movie.rental_price},
      ${movie.status}
    )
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

export async function deleteMovie(id: string) {
  const movies = await sql<{ id: string }[]>`
    DELETE FROM movies
    WHERE id = ${id}
    RETURNING id
  `;

  return Boolean(movies[0]);
}

export class RelatedResourceNotFound extends Error {}

export async function getTransactions(query: string | null = null) {
  return sql<Transaction[]>`
    SELECT transactions.*
    FROM transactions
    JOIN users ON users.id = transactions.user_id
    JOIN movies ON movies.id = transactions.movie_id
    WHERE users.name ILIKE ${`%${query ?? ''}%`}
       OR movies.title ILIKE ${`%${query ?? ''}%`}
    ORDER BY transactions.date DESC, transactions.id
  `;
}

export async function getTransaction(id: string) {
  const transactions = await sql<Transaction[]>`
    SELECT * FROM transactions WHERE id = ${id}
  `;
  return transactions[0];
}

async function getAmount(input: TransactionInput) {
  const users = await sql`SELECT id FROM users WHERE id = ${input.user_id}`;
  if (!users[0]) throw new RelatedResourceNotFound('User not found.');

  const movies = await sql<{ purchase_price: number; rental_price: number }[]>`
    SELECT purchase_price, rental_price FROM movies WHERE id = ${input.movie_id}
  `;
  if (!movies[0]) throw new RelatedResourceNotFound('Movie not found.');
  return input.type === 'purchase' ? movies[0].purchase_price : movies[0].rental_price;
}

export async function createTransaction(input: TransactionInput) {
  const amount = await getAmount(input);
  const transactions = await sql<Transaction[]>`
    INSERT INTO transactions (user_id, movie_id, type, amount, status, date)
    VALUES (${input.user_id}, ${input.movie_id}, ${input.type}, ${amount}, ${input.status}, CURRENT_DATE)
    RETURNING *
  `;
  return transactions[0];
}

export async function updateTransaction(id: string, input: TransactionInput) {
  if (!(await getTransaction(id))) return undefined;
  const amount = await getAmount(input);
  const transactions = await sql<Transaction[]>`
    UPDATE transactions
    SET user_id = ${input.user_id}, movie_id = ${input.movie_id},
        type = ${input.type}, amount = ${amount}, status = ${input.status}
    WHERE id = ${id}
    RETURNING *
  `;
  return transactions[0];
}

export async function deleteTransaction(id: string) {
  const transactions = await sql<{ id: string }[]>`
    DELETE FROM transactions WHERE id = ${id} RETURNING id
  `;
  return Boolean(transactions[0]);
}
