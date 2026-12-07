import { Col, Container, Row } from 'react-bootstrap';
import { FaTicketAlt } from 'react-icons/fa';
export default function MyTicket({ tickets, ticketCount, total }) {
     return <section id="my-tickets" className="tickets-section">
        <Container>
            <Row className="justify-content-center">
                <Col lg={9}>
                <div className="ticket-panel">
                    <div>
                        <p className="eyebrow">YOUR BOOKING</p>
                        <h2><FaTicketAlt /> My tickets</h2>
                        </div>{tickets.length === 0 ? 
                        <p className="empty">No tickets yet — choose a movie above to get started.
                        </p> : <><div className="ticket-list">{tickets.map(ticket => <div className="ticket-row" key={ticket.id}>
                            <div><b>{ticket.title}</b><small>{ticket.quantity} × ${ticket.price.toFixed(2)}</small></div><strong>${ticket.total.toFixed(2)}</strong></div>)}</div><div className="total"><span>Total ({ticketCount} tickets)</span><strong>${total.toFixed(2)}</strong></div></>}</div></Col></Row></Container></section>; }
