import { Container } from 'react-bootstrap';
import { FaEnvelope, FaFilm, FaGithub, FaMapMarkerAlt } from 'react-icons/fa';
import banner3 from '../data/banner3.jpg';
export default function Footer()
 { return <footer style={{ backgroundImage: `linear-gradient(rgba(9,12,21,.9), rgba(9,12,21,.9)), url(${banner3})`, backgroundSize: 'cover', backgroundPosition: 'center' }}><Container className="footer-content">
    <div>
        <span className="brand"><FaFilm /> CINE<span>MA</span>
        </span>
        <p>Stories feel better on the big screen.</p>
        </div>
        <div>
            <p><FaMapMarkerAlt /> 123 Cinema Street, District 1</p>
            <p>
                <FaEnvelope /> hello@cinema.example</p>
                </div>
                <div className="social"><FaGithub /> <span>© 2026 CINEMA</span>
                </div>
                </Container>
                </footer>; }
