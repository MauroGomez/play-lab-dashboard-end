import { Movie } from './definitions';

const movies: Movie[] = [
  { id: '1', title: 'The Matrix', year: 1999 },
  { id: '2', title: 'Spirited Away', year: 2001 },
];

export function getMovies(query: string = ''): Movie[] {
  return movies.filter((movie) =>
    movie.title.toLowerCase().includes(query.toLowerCase()),
  );
}

export function getMovie(id: string): Movie | undefined {
  return movies.find((movie) => movie.id === id);
}

export function getSummaryData() {
    return {
        numberOfUsers: 24,
        numberOfRentals: 42,
        numberOfSales: 18,
        totalPaidTransactions: '$12.500',
    };
}

export function getRevenue() {
    return [
        { month: 'Ene', revenue: 2000 },
        { month: 'Feb', revenue: 1800 },
        { month: 'Mar', revenue: 2200 },
        { month: 'Abr', revenue: 2500 },
        { month: 'May', revenue: 2300 },
        { month: 'Jun', revenue: 3200 },
        { month: 'Jul', revenue: 3500 },
        { month: 'Ago', revenue: 3700 },
        { month: 'Sep', revenue: 2500 },
        { month: 'Oct', revenue: 2800 },
        { month: 'Nov', revenue: 3000 },
        { month: 'Dic', revenue: 4800 },
    ];
}

export function getLatestTransactions() {
    return [
        {
            id: '1',
            name: 'Delba de Oliveira',
            image_url: '/users/delba-de-oliveira.png',
            email: 'delba@oliveira.com',
            amount: '$12.99',
        },
        {
            id: '2',
            name: 'Lee Robinson',
            image_url: '/users/lee-robinson.png',
            email: 'lee@robinson.com',
            amount: '$3.99',
        },
        {
            id: '3',
            name: 'Michael Novotny',
            image_url: '/users/michael-novotny.png',
            email: 'michael@novotny.com',
            amount: '$14.99',
        },
        {
            id: '4',
            name: 'Amy Burns',
            image_url: '/users/amy-burns.png',
            email: 'amy@burns.com',
            amount: '$4.99',
        },
        {
            id: '5',
            name: 'Balazs Orban',
            image_url: '/users/balazs-orban.png',
            email: 'balazs@orban.com',
            amount: '$9.99',
        },
    ];
}

