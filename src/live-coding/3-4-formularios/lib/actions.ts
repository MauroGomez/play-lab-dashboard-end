'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import * as model from '@/model/data';
import {
  type MovieFormErrors,
  MovieInputSchema,
} from '@/model/definitions';

type CreateMovieState = {
  errors: MovieFormErrors;
  message: string;
};

export async function createMovie(
  movieData: unknown,
): Promise<CreateMovieState> {
  const validationResult = MovieInputSchema.safeParse(movieData);

  if (!validationResult.success) {
    return {
      errors: validationResult.error.flatten().fieldErrors,
      message: 'Please fix the field errors.',
    };
  }

  try {
    await model.createMovie(validationResult.data);
  } catch (error) {
    return {
      errors: {},
      message: 'Failed to create movie.',
    };
  }

  // redirect lanza una excepción de control de flujo: debe quedar fuera del try/catch.
  revalidatePath('/dashboard/movies');
  redirect('/dashboard/movies');
}
