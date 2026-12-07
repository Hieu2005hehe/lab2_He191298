import { useState } from 'react';
import Header from './components/Header';
import Banner from './components/Banner';
import MovieList from './components/MovieList';
import MyTicket from './components/MyTicket';
import Footer from './components/Footer';
import moviesData from './data/movies';

function App() {
  const [movies, setMovies] = useState(moviesData);
  const [tickets, setTickets] = useState([]);

  const ticketCount = tickets.reduce((sum, ticket) => sum + ticket.quantity, 0);
  const total = tickets.reduce((sum, ticket) => sum + ticket.total, 0);

  const buyTicket = (movie) => {
    if (movie.availableTickets === 0) return;

    setMovies(movies.map((item) =>
        item.id === movie.id
          ? {
              ...item,
              availableTickets: item.availableTickets - 1,
              soldTickets: item.soldTickets + 1,
            }
          : item
      )
    );

    const existedTicket = tickets.find((ticket) => ticket.id === movie.id);

    if (existedTicket) {
      setTickets(tickets.map((ticket) =>
          ticket.id === movie.id
            ? {
                ...ticket,
                quantity: ticket.quantity + 1,
                total: ticket.total + movie.price,
              }
            : ticket
      ));
    } else {
      setTickets([
        ...tickets,
        {
          id: movie.id,
          title: movie.name,
          price: movie.price,
          quantity: 1,
          total: movie.price,
        },
      ]);
    }
  };

  return (
    <>
      <Header ticketCount={ticketCount} />

      <main>
        <Banner />
        <MovieList
          movies={movies}
          ticketCount={ticketCount}
          onBuyTicket={buyTicket}
        />
        <MyTicket
          tickets={tickets}
          ticketCount={ticketCount}
          total={total}
        />
      </main>

      <Footer />
    </>
  );
}

export default App;
