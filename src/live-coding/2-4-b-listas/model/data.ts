import { Movie } from "./definitions";

const movies: Movie[] = [
    { id: '1', title: 'The Matrix', release_year: 1999 },
    { id: '2', title: 'Spirited Away', release_year: 2001 },
];
 
export function getMovies(): Movie[] {
    return movies;
}