// Reemplazar las definiciones de Movie y MovieInput en src/model/definitions.ts.
// Conservar los demás tipos del archivo.
import type { z } from 'zod';
import type { MovieInputSchema, MovieSchema } from '@/model/definitions';

export type Movie = z.infer<typeof MovieSchema>;
export type MovieInput = z.infer<typeof MovieInputSchema>;
