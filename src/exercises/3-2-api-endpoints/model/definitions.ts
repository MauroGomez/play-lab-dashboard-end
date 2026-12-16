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

export type Transaction = {
  id: string;
  user_id: string;
  movie_id: string;
  type: 'rental' | 'purchase';
  amount: number;
  status: 'pending' | 'paid';
  date: string;
};

// Amount comes from the movie's current price; date is assigned on creation.
export type TransactionInput = Pick<Transaction, 'user_id' | 'movie_id' | 'type' | 'status'>;
