import type { TransactionsTableType, Movie } from '@/model/definitions';

export type MovieDetails = Pick<Movie, 'director' | 'release_year' | 'duration_minutes' | 'genre'>;
export type TransactionWithMovieDetails = TransactionsTableType & MovieDetails;
