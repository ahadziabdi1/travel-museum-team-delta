import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import Title from "@/components/common/Title";
import LandingContactForm from "@/components/landingSections/landingContactForm/LandingContactForm";
import CustomMap from "@/components/googleMaps/CustomMap";

const ContactSection = () => {
    return (
        <>
            <Container fluid className="bg-light py-5">
                <Row className="text-center mb-5">
                    <Col>
                        <Title className="custTitle fw-bold fs-1">Get In Touch!</Title>
                        <Card.Text className="text-muted fs-5 px-3 px-md-5">
                            Whether you’re searching for a new engineering partner or starting a new career, we would love to hear from you.
                            Contact us if you have any questions about our company or products.
                        </Card.Text>
                    </Col>
                </Row>

                <Row className="gx-5 gy-4 justify-content-center">
                    <Col xs={12} md={6} lg={3}>
                        <Card className="text-center h-100 p-4 shadow-lg rounded-4">
                            <Card.Title className="fw-bold fs-4">Location</Card.Title>
                            <Card.Text className="text-muted">
                                Please fill out the form below. Ask us a question by email and we will respond within a few days.
                            </Card.Text>
                        </Card>
                    </Col>

                    <Col xs={12} md={6} lg={3}>
                        <Card className="text-center h-100 p-4 shadow-lg rounded-4">
                            <Card.Title className="fw-bold fs-4">Gmail</Card.Title>
                            <Card.Text className="text-muted">
                                You can meet us at our office and discuss the details of your question.
                            </Card.Text>
                        </Card>
                    </Col>

                    <Col xs={12} md={6} lg={3}>
                        <Card className="text-center h-100 p-4 shadow-lg rounded-4">
                            <Card.Title className="fw-bold fs-4">Phone</Card.Title>
                            <Card.Text className="text-muted">
                                Get information on our latest events and meetups.
                            </Card.Text>
                        </Card>
                    </Col>
                </Row>
            </Container>

            {/* New Section Below */}
            <div className="bg-dark text-white py-5">
                <Container>
                    <Row className="text-center mb-5">
                        <Col>
                            <Title className="custTitlee fs-1">Still didn't get your answer? Hit us up!</Title>
                            <Card.Text className="fs-5 text-muted">
                                Stay updated with the latest news, events, and product launches. Subscribe to our newsletter for weekly updates.
                            </Card.Text>
                        </Col>
                    </Row>

                    <Row className="justify-content-center">
                        <Col xs={12} md={8} lg={10}>
                            <Card className="text-center p-5 shadow-lg rounded-4">
                                <LandingContactForm />
                            </Card>
                        </Col>
                    </Row>



                </Container>
            </div>


            <div className="bg-light text-white py-5">
                <Row>
                    <Col>
                        <Card className="text-center p-4 shadow-lg rounded-4">
                            <Card.Title className="fw-bold fs-4">Location</Card.Title>
                            <Card.Text className="text-muted">
                                Please fill out the form below. Ask us a question by email and we will respond within a few days.
                            </Card.Text>
                        </Card>
                        <Card className="text-center p-4 shadow-lg rounded-4">
                            <Card.Title className="fw-bold fs-4">Location</Card.Title>
                            <Card.Text className="text-muted">
                                Please fill out the form below. Ask us a question by email and we will respond within a few days.
                            </Card.Text>
                        </Card>
                        <Card className="text-center p-4 shadow-lg rounded-4">
                            <Card.Title className="fw-bold fs-4">Location</Card.Title>
                            <Card.Text className="text-muted">
                                Please fill out the form below. Ask us a question by email and we will respond within a few days.
                            </Card.Text>
                        </Card>
                        <Card className="text-center p-4 shadow-lg rounded-4">
                            <Card.Title className="fw-bold fs-4">Location</Card.Title>
                            <Card.Text className="text-muted">
                                Please fill out the form below. Ask us a question by email and we will respond within a few days.
                            </Card.Text>
                        </Card>
                                                <Card className="text-center p-4 shadow-lg rounded-4">
                            <Card.Title className="fw-bold fs-4">Location</Card.Title>
                            <Card.Text className="text-muted">
                                Please fill out the form below. Ask us a question by email and we will respond within a few days.
                            </Card.Text>
                        </Card>
                    </Col>
                </Row>
            </div>
        </>
    );
};

export default ContactSection;
