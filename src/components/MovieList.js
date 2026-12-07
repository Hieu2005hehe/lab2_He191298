import { Col, Container, Row } from 'react-bootstrap';
import MovieCard from './MovieCard';
export default function MovieList({ movies, ticketCount, onBuyTicket }) 
{ return <section id="movies" className="movie-section">
    <Container>
        <div className="section-heading">
            <div>
                <p className="eyebrow">FIND YOUR STORY</p>
                <h2>Now showing</h2>
                </div>
                <span>{ticketCount} ticket{ticketCount !== 1 ? 's' : ''} selected</span>
                    </div>
                    <Row className="g-4">{movies.map(movie => <Col sm={6} lg={4} key={movie.id}>
                    <MovieCard movie={movie} onBuyTicket={onBuyTicket} /></Col>)}
                    </Row>
                    </Container>
                    </section>; }
