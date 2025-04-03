import React from 'react';
import { Col, Container, Image, Row, Button, Stack } from 'react-bootstrap';
import logo from '../../public/images/logo.png';
import { Link } from 'react-router-dom';
import IconImage from '../components/common/IconImage';

export default function Footer() {
    return (
        <footer className="text-muted">
            <section className="footer-section py-5">
                <Container>
                    <Row className="gx-4 gy-5 text-center text-md-start">

                        <Col xs={12} md={4} className="d-flex flex-column align-items-center">
                            <Image
                                src={logo}
                                alt="Traveling Museum Logo"
                                fluid
                                className="footer-logo pt-3"
                            />

                        </Col>

                        <Col xs={12} md={4} className="d-flex flex-column align-items-center text-center contact-text">
                            <div className="contact-text">
                                <h6 className="fw-bold mb-3">Contact</h6>
                                <p className="mb-1 contact-text">
                                    <IconImage iconClass="house"/> Zlatna Dolina, 71000 Sarajevo
                                </p>
                                <p className="mb-1">
                                    <IconImage iconClass="envelope" /> teamdelta@gmail.com
                                </p>
                                <p className="mb-1">
                                    <IconImage iconClass="telephone" /> +225 883
                                </p>
                                <p className="mb-1">
                                    <IconImage iconClass="printer" /> +225 883
                                </p>
                            </div>
                        </Col>


                        <Col xs={12} md={4} className="d-flex flex-column align-items-center text-center visit-links">
                            <h6 className="fw-bold mb-3">Visit</h6>
                            <Stack gap={1}>
                                <Button as={Link} to="/museum" variant="link" className="p-0 text-reset">
                                    Museum
                                </Button>
                                <Button as={Link} to="/exhibitions" variant="link" className="p-0 text-reset">
                                    Exhibitions
                                </Button>
                                <Button as={Link} to="/paintings" variant="link" className="p-0 text-reset">
                                    Paintings
                                </Button>
                                <Button as={Link} to="/artists" variant="link" className="p-0 text-reset">
                                    Artists
                                </Button>
                            </Stack>
                        </Col>

                    </Row>
                </Container>
            </section>

            <div className="text-center py-3 footer-bottom">
                © Copyright: Traveling Museum
            </div>
        </footer>
    );
}
