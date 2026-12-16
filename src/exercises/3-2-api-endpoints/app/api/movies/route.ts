import { NextResponse } from 'next/server';
import { createMovie, getMovies } from '@/exercises/3-2-api-endpoints/model/data';
import type { MovieInput } from '@/exercises/3-2-api-endpoints/model/definitions';

export async function GET(request: Request) {
  // Leer query params de la URL: /api/movies?query=Alien
  const searchParams = new URL(request.url).searchParams;
  const query = searchParams.get('query') ?? '';

  // También se pueden leer headers con request.headers.get('accept').
  try {
    const movies = await getMovies(query);
    return Response.json(movies);
  } catch (error) {
    return Response.json(
      { error: 'Failed to fetch movies.' },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  // Asumimos el formato esperado; incorporaremos validación más adelante.
  let body: MovieInput;

  try {
    body = await request.json();
  } catch (error) {
    return NextResponse.json(
      { message: 'Invalid JSON body.' },
      { status: 400 },
    );
  }

  try {
    const movie = await createMovie(body);

    return NextResponse.json(movie, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: 'Failed to create movie.' },
      { status: 500 },
    );
  }
}
