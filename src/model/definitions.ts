// This file contains type definitions for your data.
// It describes the shape of the data, and what data type each property should accept.

import { z } from 'zod';

export const MovieSchema = z.object({
  id: z.string(),
  title: z.string().nonempty({ message: 'Please enter a title.' }),
  director: z.string().nonempty({ message: 'Please enter a director.' }),
  genre: z.string().nonempty({ message: 'Please enter a genre.' }),
  release_year: z
    .number()
    .int()
    .min(1888, { message: 'Please enter a valid release year.' }),
  rating: z.string().nonempty({ message: 'Please enter a rating.' }),
  duration_minutes: z
    .number()
    .int()
    .gt(0, { message: 'Please enter a duration greater than 0.' }),
  purchase_price: z
    .number()
    .int()
    .gt(0, { message: 'Please enter a purchase price greater than 0.' }),
  rental_price: z
    .number()
    .int()
    .gt(0, { message: 'Please enter a rental price greater than 0.' }),
  status: z.enum(['available', 'draft', 'archived'], {
    invalid_type_error: 'Please select a movie status.',  // contemplates null, and other types
  }),
});

export const MovieInputSchema = MovieSchema.omit({ id: true });

export type MovieFormErrors =
  z.inferFlattenedErrors<typeof MovieInputSchema>['fieldErrors'];

type ValidateMovieResult =
    {
      success: true;
      data: MovieInput;
    }
  | {
      success: false;
      fieldErrors: MovieFormErrors;
      message: string;
    };

export function validateMovie(input: unknown): ValidateMovieResult {
  const result = MovieInputSchema.safeParse(input);

  if (!result.success) {
    return {
      success: false,
      fieldErrors: result.error.flatten().fieldErrors,
      message: 'Please fix the field errors.',
    };
  }

  return {
    success: true,
    data: result.data,
  };
}

export type Role = 'admin' | 'editor' | 'viewer';

export type StaffUser = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
};

export type User = {
  id: string;
  name: string;
  email: string;
  image_url: string;
};

export type UsersTableType = User & {
  total_transactions: number;
  total_pending: number;
  total_paid: number;
};

export type UserField = {
  id: string;
  name: string;
};

export const TransactionSchema = z.object({
  id: z.string(),
  user_id: z.string().min(1, { message: 'Please select a user.' }),
  movie_id: z.string().min(1, { message: 'Please select a movie.' }),
  type: z.enum(['rental', 'purchase'], {
    invalid_type_error: 'Please select a transaction type.',
  }),
  status: z.enum(['pending', 'paid'], {
    invalid_type_error: 'Please select a transaction status.',
  }),
  amount: z.number().int().gt(0),
  date: z.string(),
});

export const TransactionFormSchema = TransactionSchema.omit({
  id: true,
  date: true,
  amount: true,
});

export type TransactionFormErrors =
  z.inferFlattenedErrors<typeof TransactionFormSchema>['fieldErrors'];

export type Transaction = z.infer<typeof TransactionSchema>;

export type TransactionsTableType = Transaction & {
  name: string;
  email: string;
  image_url: string;
  movie_title: string;
};

export type TransactionInput = Omit<Transaction, 'id'>;

export type MovieStatus = 'available' | 'draft' | 'archived';

export type Movie = z.infer<typeof MovieSchema>;

export type MovieInput = z.infer<typeof MovieInputSchema>;

export type MovieField = {
  id: string;
  title: string;
  purchase_price: number;
  rental_price: number;
};

export type Revenue = {
  month: string;
  revenue: number;
};

export type LatestTransaction = {
  id: string;
  name: string;
  image_url: string;
  email: string;
  amount: number;
};
