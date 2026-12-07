import { Badge, Container, Nav, Navbar } from 'react-bootstrap';
import { FaFilm, FaTicketAlt } from 'react-icons/fa';

export default function Header({ ticketCount }) {
  return (
    <Navbar expand="lg" fixed="top" className="nav-glass" variant="dark">
      <Container>
        <Navbar.Brand href="#home" className="brand"><FaFilm /> CINE<span>MA</span></Navbar.Brand>
        <Navbar.Toggle aria-controls="menu" />
        <Navbar.Collapse id="menu">
          <Nav className="ms-auto align-items-lg-center">
            <Nav.Link href="#movies">Movies</Nav.Link>
            <Nav.Link href="#movies">Now Showing</Nav.Link>
            <Nav.Link href="#movies">Coming Soon</Nav.Link>
            <Nav.Link href="#my-tickets" className="ticket-nav">
              <FaTicketAlt /> My Tickets <Badge pill>{ticketCount}</Badge>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
