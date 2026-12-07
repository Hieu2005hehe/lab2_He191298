import { Col, Container, Row } from 'react-bootstrap';

export default function MyTicket({ tickets, ticketCount, total }) {
  return (
    <section id="my-tickets" className="tickets-section">
      <Container>
        <Row className="justify-content-center">
          <Col lg={9}>
            <div className="ticket-panel">
              <h2>My Tickets</h2>

              {tickets.length === 0 && <p>No tickets purchased yet.</p>}

              {tickets.map((ticket) => (
                <div className="ticket-row" key={ticket.id}>
                  <span>{ticket.title} ({ticket.quantity} ticket)</span>
                  <span>{ticket.total.toLocaleString('vi-VN')} VND</span>
                </div>
              ))}

              {tickets.length > 0 && (
                <h5>Total: {ticketCount} tickets - {total.toLocaleString('vi-VN')} VND</h5>
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
