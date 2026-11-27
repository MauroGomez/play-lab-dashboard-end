export type MovieStatus = 'available' | 'draft' | 'archived';

export type Movie = {
  id: string;
  title: string;
  director: string;
  genre: string;
  release_year: number;
  rating: string;
  duration_minutes: number;
  purchase_price: number;
  rental_price: number;
  status: MovieStatus;
};

export type MovieInput = Omit<Movie, 'id'>;