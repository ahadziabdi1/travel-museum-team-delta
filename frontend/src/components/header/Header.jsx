import { Container, Dropdown, Image, Nav, Navbar, Modal, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import logo from '../../assets/images/logo.png';
import user from '../../data/User';

function Header() {
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        setShowLogoutModal(false);
        navigate('/');
    };

    return (
        <>
            <Navbar collapseOnSelect expand="lg" className="bg-body-tertiary">
                <Container fluid className="px-5">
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
                                    <Dropdown.Toggle variant="link" id="dropdown-profile" className="nav-link dark-text rounded-0 pb-1">
                                        Profile
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu>
                                        <Dropdown.Item as={Link} to="/profile">My Profile</Dropdown.Item>
                                        <Dropdown.Item as={Link} to="/favorites">Favorites</Dropdown.Item>
                                        <Dropdown.Item onClick={() => setShowLogoutModal(true)}>Sign Out</Dropdown.Item>
                                    </Dropdown.Menu>
                                </Dropdown>
                            )}
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>

            <Modal
                show={showLogoutModal}
                onHide={() => setShowLogoutModal(false)}
                centered
                className='shadow-lg p-3'
            >
                <Modal.Header closeButton className="museum-header align-items-center justify-content-center dark-text border-0">
                    <Modal.Title className="museum-title dark-text">Confirm Logout</Modal.Title>
                </Modal.Header>
                <Modal.Body className="dark-text">
                    Are you sure you want to sign out?
                </Modal.Body>
                <Modal.Footer className="museum-footer border-0">
                    <Button variant="outline-secondary" onClick={() => setShowLogoutModal(false)}>
                        Stay
                    </Button>
                    <Button variant="danger" onClick={handleLogout}>
                        Sign Out
                    </Button>
                </Modal.Footer>
            </Modal>

        </>
    );
}

export default Header;