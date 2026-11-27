import { z } from 'zod';
import type { MovieInput } from '@/model/definitions';

const MovieFormSchema = z.object({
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

export type MovieFormErrors =
  z.inferFlattenedErrors<typeof MovieFormSchema>['fieldErrors'];

type ValidateMovieResult =
  | {
      success: true;
      data: MovieInput;
    }
  | {
      success: false;
      fieldErrors: MovieFormErrors;
      message: string;
    };

export function validateMovie(input: unknown): ValidateMovieResult {
  const result = MovieFormSchema.safeParse(input);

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
