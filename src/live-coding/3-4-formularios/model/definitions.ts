// Incorporar estos esquemas y tipos en src/model/definitions.ts.
// Conservar los demás tipos del archivo.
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

export type Movie = z.infer<typeof MovieSchema>;
export type MovieInput = z.infer<typeof MovieInputSchema>;
