'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { signIn } from '@/auth';
import { AuthError } from 'next-auth';
import {
  type MovieFormErrors,
  MovieInputSchema,
  type TransactionFormErrors,
  TransactionFormSchema,
} from '@/model/definitions';
import * as model from '@/model/data';
import { can } from '@/lib/authorization';


export type State = {
  errors?: TransactionFormErrors;
  message?: string | null;
};

export async function createTransaction(prevState: State, formData: FormData) {
  if (!(await can('transactions:create'))) {
    return { message: 'Unauthorized: you cannot create transactions.' };
  }

  // Validate form fields using Zod
  const validatedFields = TransactionFormSchema.safeParse({
    user_id: formData.get('user_id'),
    movie_id: formData.get('movie_id'),
    type: formData.get('type'),
    status: formData.get('status'),
  });

  // If form validation fails, return errors early. Otherwise, continue.
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to Create Transaction.',
    };
  }

  const { movie_id, type } = validatedFields.data;
  const date = new Date().toISOString().split('T')[0];

  try {
    const movie = await model.getMovie(movie_id);

    if (!movie) {
      return { message: 'Movie not found. Failed to Create Transaction.' };
    }

    const amount = type === 'purchase' ? movie.purchase_price : movie.rental_price;

    await model.createTransaction({
      ...validatedFields.data,
      amount,
      date,
    });
  } catch (error) {
    return {
      message: 'Database Error: Failed to Create Transaction.',
    };
  }

  revalidatePath('/dashboard/transactions');
  redirect('/dashboard/transactions');
}

export async function updateTransaction(
  id: string,
  prevState: State,
  formData: FormData,
) {
  if (!(await can('transactions:update'))) {
    return { message: 'Unauthorized: you cannot update transactions.' };
  }

  const validatedFields = TransactionFormSchema.safeParse({
    user_id: formData.get('user_id'),
    movie_id: formData.get('movie_id'),
    type: formData.get('type'),
    status: formData.get('status'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to Update Transaction.',
    };
  }

  const { movie_id, type } = validatedFields.data;

  try {
    const movie = await model.getMovie(movie_id);

    if (!movie) {
      return { message: 'Movie not found. Failed to Update Transaction.' };
    }

    const amount =
      type === 'purchase' ? movie.purchase_price : movie.rental_price;

    await model.updateTransaction(id, {
      ...validatedFields.data,
      amount,
    });
  } catch (error) {
    return { message: 'Database Error: Failed to Update Transaction.' };
  }

  revalidatePath('/dashboard/transactions');
  redirect('/dashboard/transactions');
}

export async function deleteTransaction(id: string) {
  if (!(await can('transactions:delete'))) {
    throw new Error('Unauthorized: you cannot delete transactions.');
  }
  await model.deleteTransaction(id);
  revalidatePath('/dashboard/transactions');
}

type CreateMovieState = {
  success: boolean;
  errors: MovieFormErrors;
  message: string | null;
};

export async function createMovie(
  movieData: unknown,
): Promise<CreateMovieState> {
  if (!(await can('movies:create'))) {
    return {
      success: false,
      errors: {},
      message: 'Unauthorized: you cannot create movies.',
    };
  }

  const result = MovieInputSchema.safeParse(movieData);

  if (!result.success) {
    return {
      success: false,
      errors: result.error.flatten().fieldErrors,
      message: 'Please fix the field errors.',
    };
  }

  try {
    await model.createMovie(result.data);
  } catch (error) {
    return {
      success: false,
      errors: {},
      message: 'Failed to create movie.',
    };
  }

  await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate a delay for demonstration purposes
  
  // revalidatePath('/dashboard/movies');
  // redirect('/dashboard/movies');

  return {
    success: true,
    errors: {},
    message: null,
  };
}

type UpdateMovieState = CreateMovieState;

export async function updateMovie(
  id: string,
  movieData: unknown,
): Promise<UpdateMovieState> {
  if (!(await can('movies:update'))) {
    return {
      success: false,
      errors: {},
      message: 'Unauthorized: you cannot update movies.',
    };
  }

  const result = MovieInputSchema.safeParse(movieData);

  if (!result.success) {
    return {
      success: false,
      errors: result.error.flatten().fieldErrors,
      message: 'Please fix the field errors.',
    };
  }

  try {
    await model.updateMovie(id, result.data);
  } catch (error) {
    return {
      success: false,
      errors: {},
      message: 'Failed to update movie.',
    };
  }

  revalidatePath('/dashboard/movies');
  return { success: true, errors: {}, message: null };
}

export async function deleteMovie(id: string) {
  if (!(await can('movies:delete'))) {
    throw new Error('Unauthorized: you cannot delete movies.');
  }
  await model.deleteMovie(id);
  revalidatePath('/dashboard/movies');
}

export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    await signIn('credentials', formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Invalid credentials.';
        default:
          return 'Something went wrong.';
      }
    }
    throw error;
  }
}
