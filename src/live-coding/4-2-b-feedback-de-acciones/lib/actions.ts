'use server';

import { type MovieFormErrors, MovieInputSchema } from '@/model/definitions';
import * as model from '@/model/data';

type CreateMovieState = {
  success: boolean;
  errors: MovieFormErrors;
  message: string | null;
};

export async function createMovie(
  movieData: unknown,
): Promise<CreateMovieState> {
  const validationResult = MovieInputSchema.safeParse(movieData);

  if (!validationResult.success) {
    return {
      success: false,
      errors: validationResult.error.flatten().fieldErrors,
      message: 'Please fix the field errors.',
    };
  }

  try {
    await model.createMovie(validationResult.data);
  } catch (error) {
    return {
      success: false,
      errors: {},
      message: 'Failed to create movie.',
    };
  }
  

  return {
    success: true,
    errors: {},
    message: null,
  };
}
