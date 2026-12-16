import { NextResponse } from 'next/server';
import { createMovie, getMovies } from '@/model/data';
import { MovieInputSchema } from '@/model/definitions';

export async function GET(request: Request) {
  const searchParams = new URL(request.url).searchParams;
  const query = searchParams.get('query') ?? '';

  try {
    const movies = await getMovies(query);

    return NextResponse.json(movies);
  } catch (error) {
    return NextResponse.json(
      { message: 'Failed to fetch movies.' },
      { status: 500 },
    );
  }
}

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
