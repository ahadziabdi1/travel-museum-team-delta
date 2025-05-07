import { Container, Dropdown, Image, Nav, Navbar, Modal, Button } from 'react-bootstrap';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import logo from '../../assets/images/logo.png';
import { getCurrentUser, isLoggedIn } from '../../data/auth';
import axios from 'axios';

function Header() {
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const user = getCurrentUser();
    const loggedIn = isLoggedIn();

    const isActive = (path) => {
        if (Array.isArray(path)) {
            return path.some(p => location.pathname.startsWith(p));
        }
        return location.pathname === path || location.pathname.startsWith(path);
    };

    const handleLogout = async () => {
        try {
            await axios.post("http://localhost:5050/api/auth/logout", {}, { withCredentials: true });
            localStorage.removeItem("token");
            localStorage.removeItem("user");

            setShowLogoutModal(false);
            navigate("/");
            window.location.reload();
        } catch (error) {
            console.error("Logout failed", error);
        }
    };

    return (
        <>
            <Navbar collapseOnSelect expand="lg" className="bg-body-tertiary" sticky="top">
                <Container fluid className="px-5">
                    <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
                        <Image src={logo} className="img-fluid header-logo" />
                    </Navbar.Brand>
                    <Navbar.Toggle aria-controls="responsive-navbar-nav" />
                    <Navbar.Collapse id="responsive-navbar-nav">
                        <Nav className="d-flex gap-4 align-items-center">
                            <Nav.Link
                                as={Link}
                                to="/exhibitions"
                                className={isActive("/exhibitions") ? "active" : ""}
                            >
                                Exhibitions
                            </Nav.Link>

                            <Nav.Link
                                as={Link}
                                to="/paintings"
                                className={isActive("/paintings") ? "active" : ""}
                            >
                                Paintings
                            </Nav.Link>

                            <Nav.Link
                                as={Link}
                                to="/museums"
                                className={isActive(["/museums", "/museum/"]) ? "active" : ""}
                            >
                                Museums
                            </Nav.Link>

                            {/* Show Artists only for non-admin users */}
                            {(!loggedIn || user.role !== "admin") && (
                                <Nav.Link
                                    as={Link}
                                    to="/artists"
                                    className={isActive(["/artists", "/artist/"]) ? "active" : ""}
                                >
                                    Artists
                                </Nav.Link>
                            )}

                            {/* Dashboard for Admin or Curator */}
                            {loggedIn && (user.role === "admin" || user.role === "curator") && (
                                <Nav.Link
                                    as={Link}
                                    to="/dashboard"
                                    className={isActive("/dashboard") ? "active" : ""}
                                >
                                    Dashboard
                                </Nav.Link>
                            )}

                            <Nav.Link
                                as={Link}
                                to="/contact"
                                className={isActive("/contact") ? "active" : ""}
                            >
                                Contact
                            </Nav.Link>

                            {/* Sign In / Profile */}
                            {!loggedIn ? (
                                <Nav.Link
                                    as={Link}
                                    to="/signin"
                                    className={isActive("/signin") ? "active" : ""}
                                >
                                    Sign In
                                </Nav.Link>
                            ) : (
                                <Dropdown>
                                    <Dropdown.Toggle variant="link" id="dropdown-profile" className="nav-link dark-text rounded-0 pb-1">
                                        Profile
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu>
                                        <Dropdown.Item as={Link} to="/profile">My Profile</Dropdown.Item>
                                        {/* Only show Favorites for non-admin and non-curator users */}
                                        {(user.role !== "admin" && user.role !== "curator") && (
                                            <Dropdown.Item as={Link} to="/favorites">Favorites</Dropdown.Item>
                                        )}
                                        <Dropdown.Item onClick={() => setShowLogoutModal(true)}>Sign Out</Dropdown.Item>
                                    </Dropdown.Menu>
                                </Dropdown>
                            )}
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>

            {/* Logout Confirmation Modal */}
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
