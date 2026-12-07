import React, { useMemo, useState } from 'react';
import Header from './components/Header';
import Banner from './components/Banner';
import MovieList from './components/MovieList';
import MyTicket from './components/MyTicket';
import Footer from './components/Footer';
import moviesData from './data/movies';

function App() {
  const [movies, setMovies] = useState(moviesData);
  const [tickets, setTickets] = useState([]);

  const ticketCount = tickets.reduce(
    (sum, ticket) => sum + ticket.quantity,
    0
  );

  const total = useMemo(
    () => tickets.reduce((sum, ticket) => sum + ticket.total, 0),
    [tickets]
  );

  const buyTicket = (movie) => {
    if (movie.availableTickets === 0) return;

    setMovies((currentMovies) =>
      currentMovies.map((item) =>
        item.id === movie.id
          ? {
              ...item,
              availableTickets: item.availableTickets - 1,
              soldTickets: item.soldTickets + 1,
            }
          : item
      )
    );

    setTickets((currentTickets) => {
      const existedTicket = currentTickets.find(
        (ticket) => ticket.id === movie.id
      );

      if (existedTicket) {
        return currentTickets.map((ticket) =>
          ticket.id === movie.id
            ? {
                ...ticket,
                quantity: ticket.quantity + 1,
                total: ticket.total + movie.price,
              }
            : ticket
        );
      }

      return [
        ...currentTickets,
        {
          id: movie.id,
          title: movie.title,
          price: movie.price,
          quantity: 1,
          total: movie.price,
        },
      ];
    });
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