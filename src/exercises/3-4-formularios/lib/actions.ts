'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import * as model from '../model/data';
import { getMovie, updateMovie as persistMovie } from '@/exercises/3-2-api-endpoints/model/data';
import { MovieInputSchema, type MovieFormErrors } from '@/live-coding/3-4-formularios/model/definitions';
import {
  TransactionFormSchema,
  type TransactionFormErrors,
} from '../model/definitions';

type MovieErrorState = { errors: MovieFormErrors; message: string };
type TransactionErrorState = { errors: TransactionFormErrors; message: string };

export async function updateMovie(id: string, movieData: unknown): Promise<MovieErrorState> {
  const validationResult = MovieInputSchema.safeParse(movieData);
  if (!validationResult.success) {
    return {
      errors: validationResult.error.flatten().fieldErrors,
      message: 'Please fix the field errors.',
    };
  }

  try {
    const movie = await persistMovie(id, validationResult.data);
    if (!movie) return { errors: {}, message: 'Movie not found.' };
  } catch (error) {
    return { errors: {}, message: 'Failed to update movie.' };
  }

  // redirect lanza una excepción de control de flujo: debe quedar fuera del try/catch.
  revalidatePath('/dashboard/movies');
  redirect('/dashboard/movies');
}

export async function createTransaction(transactionData: unknown): Promise<TransactionErrorState> {
  const validationResult = TransactionFormSchema.safeParse(transactionData);
  if (!validationResult.success) {
    return {
      errors: validationResult.error.flatten().fieldErrors,
      message: 'Please fix the field errors.',
    };
  }

  try {
    const { user_id, movie_id, type } = validationResult.data;
    const user = await model.getUser(user_id);
    if (!user) {
      return { errors: { user_id: ['User not found.'] }, message: 'Please select an existing user.' };
    }
    const movie = await getMovie(movie_id);
    if (!movie) {
      return { errors: { movie_id: ['Movie not found.'] }, message: 'Please select an existing movie.' };
    }

    const amount = type === 'purchase' ? movie.purchase_price : movie.rental_price;
    const date = new Date().toISOString().split('T')[0];
    await model.createTransaction({ ...validationResult.data, amount, date });
  } catch (error) {
    return { errors: {}, message: 'Failed to create transaction.' };
  }

  revalidatePath('/dashboard/transactions');
  redirect('/dashboard/transactions');
}
