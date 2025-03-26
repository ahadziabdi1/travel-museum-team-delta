import { Container, Dropdown, Image, Nav, Navbar } from 'react-bootstrap';
import logo from '../../public/images/logo.png';
import user from '../data/User';

function Header() {
    return (
        <Navbar collapseOnSelect expand="lg" className="bg-body-tertiary">
            <Container className="d-flex justify-content-center align-items-center">
                <Navbar.Brand href="#home" className="d-flex align-items-center">
                    <Image src={logo} style={{ height: '55px' }} />
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="responsive-navbar-nav" />
                <Navbar.Collapse id="responsive-navbar-nav">
                    <Nav className="d-flex gap-4">
                        <Nav.Link href="#">Exhibitions</Nav.Link>
                        <Nav.Link href="#">Paintings</Nav.Link>
                        {user.role == "user" || user.role == "visitor" ? (<Nav.Link href="#Artists">Artists</Nav.Link>) : null}
                        {user.role == "admin" ? (<Nav.Link href="#Dashboard">Dashboard</Nav.Link>) : null}
                        {user.role == "user" || user.role == "visitor" ? (<Nav.Link href="#Contact">Contact</Nav.Link>) : null}
                        {user.role == "visitor" ? (<Nav.Link href="/register">Sign In</Nav.Link>) : null}
                        {user.role == "user" || user.role == "admin" ? (
                            <Dropdown>
                                <Dropdown.Toggle variant="link" id="dropdown-profile" className="nav-link">
                                    Profile
                                </Dropdown.Toggle>
                                <Dropdown.Menu>
                                    <Dropdown.Item href="#Favorites">Favorites</Dropdown.Item>
                                    <Dropdown.Item href="#SignOut">Sign Out</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        ) : null}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}
export default Header;