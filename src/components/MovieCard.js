import { Button, Card } from 'react-bootstrap';
import banner2 from '../data/banner2.jpg';

export default function MovieCard({ movie, onBuyTicket }) {
  const soldOut = movie.availableTickets === 0;

  return (
    <Card className="movie-card h-100">
      <Card.Img variant="top" src={banner2} alt={movie.name} />
      <Card.Body>
        <Card.Title>{movie.name}</Card.Title>
        <p>Genre: {movie.genre}</p>
        <p>Duration: {movie.duration} minutes</p>
        <p>Price: {movie.price.toLocaleString('vi-VN')} VND</p>
        <p>Available tickets: {movie.availableTickets}</p>
        <p>Sold tickets: {movie.soldTickets}</p>
        <p>Status: {soldOut ? 'OUT OF STOCK' : movie.status}</p>
        <Button disabled={soldOut} onClick={() => onBuyTicket(movie)}>
          {soldOut ? 'Sold out' : 'Buy ticket'}
        </Button>
      </Card.Body>
    </Card>
  );
}
