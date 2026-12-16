import 'server-only';
import { sql } from '@/lib/db';
import type { TransactionsTableType, Movie } from '@/model/definitions';

export type MovieDetails = Pick<Movie, 'director' | 'release_year' | 'duration_minutes' | 'genre'>;
export type TransactionWithMovieDetails = TransactionsTableType & MovieDetails;

const ITEMS_PER_PAGE = 6;

export async function getFilteredTransactions(
  query: string,
  currentPage: number,
) {
  const offset = (currentPage - 1) * ITEMS_PER_PAGE;

  try {
    const transactions = await sql<TransactionWithMovieDetails[]>`
      SELECT
        transactions.id,
        transactions.user_id,
        transactions.movie_id,
        transactions.type,
        transactions.amount,
        transactions.date,
        transactions.status,
        users.name,
        users.email,
        users.image_url,
        movies.title AS movie_title,
        movies.director,
        movies.release_year,
        movies.duration_minutes,
        movies.genre
      FROM transactions
      JOIN users ON transactions.user_id = users.id
      JOIN movies ON transactions.movie_id = movies.id
      WHERE
        users.name ILIKE ${`%${query}%`} OR
        users.email ILIKE ${`%${query}%`} OR
        movies.title ILIKE ${`%${query}%`} OR
        transactions.type ILIKE ${`%${query}%`} OR
        transactions.amount::text ILIKE ${`%${query}%`} OR
        transactions.date::text ILIKE ${`%${query}%`} OR
        transactions.status ILIKE ${`%${query}%`}
      ORDER BY transactions.date DESC
      LIMIT ${ITEMS_PER_PAGE} OFFSET ${offset}
    `;

    return transactions;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch transactions.');
  }
}

