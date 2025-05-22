import { useEffect } from 'react';
import { Button, Container, Dropdown, Image, Modal, Nav, Navbar } from 'react-bootstrap';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { getNotifications } from '@/api/NotificationsApi';
import socket from '@/socket';
import { useState } from 'react';
import logo from '../../assets/images/logo.png';
import { getCurrentUser, isLoggedIn } from '../../data/auth';
import { FaUserCircle } from 'react-icons/fa';
import API from '../../api/AxiosInstance';

function Header() {
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const [expanded, setExpanded] = useState(false);
    const user = getCurrentUser();
    const [unreadCount, setUnreadCount] = useState(0);

    useEffect(() => {
        const loadUnreadCount = async () => {
            try {
                const { notifications = [] } = await getNotifications();
                const unread = notifications.filter(n => !n.read);
                setUnreadCount(unread.length);
            } catch (err) {
                console.error("Failed to fetch notifications", err);
            }
        };

        if (user?.role === 'admin') {
            loadUnreadCount();

            socket.on('notificationCreated', loadUnreadCount);
            socket.on('notificationRead', loadUnreadCount);
            socket.on('notificationReplied', loadUnreadCount);

            return () => {
                socket.off('notificationCreated', loadUnreadCount);
                socket.off('notificationRead', loadUnreadCount);
                socket.off('notificationReplied', loadUnreadCount);
            };
        }
    }, [user?.role]);


    const navigate = useNavigate();
    const location = useLocation();
    const loggedIn = isLoggedIn();

    const isActive = (path) => {
        if (Array.isArray(path)) return path.some(p => location.pathname.startsWith(p));
        return location.pathname === path || location.pathname.startsWith(path);
    };

    const handleLogout = async () => {
        try {
            await API.post("/auth/logout", {}, { withCredentials: true });
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            setShowLogoutModal(false);
            navigate("/");
            window.location.reload();
        } catch (error) {
            console.error("Logout failed", error);
        }
    };

    const closeNav = () => setExpanded(false);

    return (
        <>
            <Navbar
                expanded={expanded}
                onToggle={() => setExpanded(!expanded)}
                collapseOnSelect
                expand="lg"
                className="bg-body-tertiary fs-5"
                sticky="top"
            >
                <Container fluid className="px-3 px-md-5">
                    <Navbar.Brand as={Link} to="/" className="align-items-center">
                        <Image src={logo} className="img-fluid header-logo" />
                    </Navbar.Brand>

                    <Navbar.Toggle aria-controls="responsive-navbar-nav" />
                    <Navbar.Collapse id="responsive-navbar-nav" className="justify-content-end">
                        <Nav className="d-flex gap-2 align-items-center">

                            <Nav.Link
                                as={Link}
                                to="/exhibitions"
                                onClick={closeNav}
                                className={isActive('/exhibitions') ? 'active' : 'text-dark'}
                            >
                                Exhibitions
                            </Nav.Link>

                            <Nav.Link
                                as={Link}
                                to="/paintings"
                                onClick={closeNav}
                                className={isActive('/paintings') ? 'active' : 'text-dark'}
                            >
                                Paintings
                            </Nav.Link>

                            <Nav.Link
                                as={Link}
                                to="/museums"
                                onClick={closeNav}
                                className={isActive(['/museums', '/museum/']) ? 'active' : 'text-dark'}
                            >
                                Museums
                            </Nav.Link>

                            <Nav.Link
                                as={Link}
                                to="/artists"
                                onClick={closeNav}
                                className={isActive(['/artists', '/artist/']) ? 'active' : 'text-dark'}
                            >
                                Artists
                            </Nav.Link>

                            {loggedIn && (user.role === 'admin' || user.role === 'curator') && (
                                <Nav.Link
                                    as={Link}
                                    to="/dashboard"
                                    onClick={closeNav}
                                    className={`position-relative ${isActive('/dashboard') ? 'active' : 'text-dark'}`}
                                >
                                    <span className="position-relative">
                                        Dashboard
                                        {user.role === 'admin' && unreadCount > 0 && (
                                            <span className="notification-badge">
                                                {unreadCount}
                                            </span>
                                        )}
                                    </span>
                                </Nav.Link>

                            )}
                            <Nav.Link
                                as={Link}
                                to="/contact"
                                onClick={closeNav}
                                className={isActive('/contact') ? 'active' : 'text-dark'}
                            >
                                Contact
                            </Nav.Link>

                            {!loggedIn ? (
                                <>
                                    <Nav.Link
                                        as={Link}
                                        to="/signin"
                                        onClick={closeNav}
                                        className={isActive('/signin') ? 'active' : 'text-dark d-none d-lg-block'}
                                    >
                                        Sign In
                                    </Nav.Link>

                                    <Nav.Link
                                        as={Link}
                                        to="/signin"
                                        onClick={closeNav}
                                        className={`${isActive('/signin') ? 'active' : 'text-dark'} d-lg-none w-100 border-top border-2 mt-2 pt-3 text-center fw-bold`}
                                    >
                                        Sign In
                                    </Nav.Link>
                                </>
                            ) : (
                                <>
                                    <div className="d-none d-lg-block">
                                        <Dropdown align="end">
                                            <Dropdown.Toggle className="text-dark" variant="link" id="dropdown-profile">
                                                <FaUserCircle size={30} />
                                            </Dropdown.Toggle>
                                            <Dropdown.Menu className="text-dark">
                                                <Dropdown.Item
                                                    as={Link}
                                                    to="/profile"
                                                    className="fs-6"
                                                    onClick={closeNav}
                                                >
                                                    My Profile
                                                </Dropdown.Item>
                                                {user.role !== 'admin' && user.role !== 'curator' && (
                                                    <Dropdown.Item
                                                        as={Link}
                                                        to="/favorites"
                                                        className="fs-6"
                                                        onClick={closeNav}
                                                    >
                                                        Favorites
                                                    </Dropdown.Item>
                                                )}
                                                <Dropdown.Item
                                                    className="fw-bold fs-6"
                                                    onClick={() => { closeNav(); setShowLogoutModal(true); }}
                                                >
                                                    Sign Out
                                                </Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>
                                    </div>

                                    <div className="d-lg-none w-100 border-top border-2 mt-2 pt-3 text-center">
                                        <Nav.Link as={Link} to="/profile" className="text-dark" onClick={closeNav}>
                                            My Profile
                                        </Nav.Link>
                                        {user.role !== 'admin' && user.role !== 'curator' && (
                                            <Nav.Link as={Link} to="/favorites" className="text-dark" onClick={closeNav}>
                                                Favorites
                                            </Nav.Link>
                                        )}
                                        <Nav.Link
                                            className="text-dark fw-bold"
                                            onClick={() => { closeNav(); setShowLogoutModal(true); }}
                                        >
                                            Sign Out
                                        </Nav.Link>
                                    </div>
                                </>
                            )}
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>

            <Modal
                show={showLogoutModal}
                onHide={() => setShowLogoutModal(false)}
                centered
                className="shadow-lg p-3"
            >
                <Modal.Header
                    closeButton
                    className="museum-header align-items-center justify-content-center dark-text border-0"
                >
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
