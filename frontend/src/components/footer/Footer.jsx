import React from 'react';
import { Button, Col, Container, Image, Row, Stack, Card } from 'react-bootstrap';
import logo from '../../assets/images/logo.png';
import { Link } from 'react-router-dom';
import IconImage from '../common/IconImage/IconImage';
import Label from '../common/label/Label';

export default function Footer() {
    return (
        <div className="text-muted">
            <div className="footer-section py-5">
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
                            <Label className="fw-bold text-center mb-3">Contact</Label>
                            <Card.Text className="mb-1 contact-text">
                                <IconImage iconClass="house" /> Zlatna Dolina, 71000 Sarajevo
                            </Card.Text>
                            <Card.Text className="mb-1">
                                <IconImage iconClass="envelope" /> teamdelta@gmail.com
                            </Card.Text>
                            <Card.Text className="mb-1">
                                <IconImage iconClass="telephone" /> +225 883
                            </Card.Text>
                            <Card.Text className="mb-1">
                                <IconImage iconClass="printer" /> +225 883
                            </Card.Text>
                        </Col>
                        <Col xs={12} md={4} className="d-flex flex-column align-items-center text-center visit-links">
                            <Label className="fw-bold text-center mb-3">Visit</Label>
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
            </div>

            <div className="text-center py-3 footer-bottom">
                © Copyright: Traveling Museum
            </div>
        </div>
    );
}
