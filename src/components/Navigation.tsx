import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link, NavLink } from 'react-router-dom';

const Navigation = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
      <Container>
        <Navbar.Brand as={Link} to="/">Commerce App</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/upload">
              <i className="bi bi-upload me-1"></i> Cargar CSV
            </Nav.Link>
            <Nav.Link as={NavLink} to="/process">
              <i className="bi bi-gear me-1"></i> Procesar
            </Nav.Link>
            <Nav.Link as={NavLink} to="/errors">
              <i className="bi bi-exclamation-triangle me-1"></i> Errores
            </Nav.Link>
          </Nav>
          <Nav>
            <Nav.Link as={NavLink} to="/login">
              <i className="bi bi-person-circle me-1"></i> Login
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
