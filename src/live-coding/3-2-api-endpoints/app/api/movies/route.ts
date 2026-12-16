import { getMovies } from '@/live-coding/3-2-api-endpoints/model/data';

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
