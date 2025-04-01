import { Container, Dropdown, Image, Nav, Navbar } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import logo from '../../public/images/logo.png';
import user from '../data/User';

function Header() {
    return (
        <Navbar collapseOnSelect expand="lg" className="bg-body-tertiary">
            <Container className="d-flex justify-content-center align-items-center">
                <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
                    <Image src={logo} className="img-fluid header-logo" />
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="responsive-navbar-nav" />
                <Navbar.Collapse id="responsive-navbar-nav">
                    <Nav className="d-flex gap-4">
                        <Nav.Link as={Link} to="/exhibitions">Exhibitions</Nav.Link>
                        <Nav.Link as={Link} to="/paintings">Paintings</Nav.Link>
                        <Nav.Link as={Link} to="/museums">Museums</Nav.Link>
                        {!user.is_logged || user.role !== "admin" ? (
                            <Nav.Link as={Link} to="/artists">Artists</Nav.Link>
                        ) : null}

                        {user.is_logged && user.role !== "user" ? (
                            <Nav.Link as={Link} to={user.role === "admin" ? "/admin" : "/curator"}>Dashboard</Nav.Link>
                        ) : (
                            <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
                        )}

                        {!user.is_logged ? (
                            <Nav.Link as={Link} to="/signin">Sign In</Nav.Link>
                        ) : (
                            <Dropdown>
                                <Dropdown.Toggle variant="link" id="dropdown-profile" className="nav-link">
                                    Profile
                                </Dropdown.Toggle>
                                <Dropdown.Menu>
                                    <Dropdown.Item as={Link} to="/profile">My Profile</Dropdown.Item>
                                    <Dropdown.Item as={Link} to="/favorites">Favorites</Dropdown.Item>
                                    <Dropdown.Item as={Link} to="/signout">Sign Out</Dropdown.Item>
                                </Dropdown.Menu>

                            </Dropdown>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}
export default Header;