import { NextResponse } from 'next/server';
import { createMovie } from '@/model/data';
import { MovieInputSchema } from '@/model/definitions';

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch (error) {
    return NextResponse.json(
      { message: 'Invalid JSON body.' },
      { status: 400 },
    );
  }

  // Para demostrar latencia, agregar temporalmente aquí una demora de 2 segundos.
  const validationResult = MovieInputSchema.safeParse(body);

  if (!validationResult.success) {
    return NextResponse.json(
      {
        errors: validationResult.error.flatten().fieldErrors,
        message: 'Please fix the field errors.',
      },
      { status: 400 },
    );
  }

  try {
    const movie = await createMovie(validationResult.data);

    return NextResponse.json(movie, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: 'Failed to create movie.' },
      { status: 500 },
    );
  }
}
