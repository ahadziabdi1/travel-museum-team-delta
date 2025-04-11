import React, { useState } from "react";
import { Button, Form, Container, Row, Col } from "react-bootstrap";
import TitleText from "../../common/sectionTitle/SectionTitle";

const ContactForm = () => {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.email) {
            alert("Email is required!");
            return;
        }
        alert("Form submitted successfully!");
        setFormData({ name: "", email: "", message: "" });
    };

    return (
        <Container className="py-5">
            <div className="cardCustom card p-4 border-0">
                <TitleText className="text-center mb-4 collaborate_text">Wanna collaborate?</TitleText>
                <Form onSubmit={handleSubmit}>
                    <Row className="justify-content-center mb-4">
                        <Col xs={12} md={10} lg={10}>
                            <Form.Group controlId="formMessage">
                                <Form.Label>Message</Form.Label>
                                <Form.Control
                                    name="message"
                                    as="textarea"
                                    rows={7}
                                    placeholder="Type your message..."
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="form-control-lg fs-6"
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row className="justify-content-center mb-4">
                        <Col xs={12} md={5} className="mb-3 mb-md-0">
                            <Form.Group controlId="formName">
                                <Form.Label>Name</Form.Label>
                                <Form.Control
                                    name="name"
                                    type="text"
                                    placeholder="Your Name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="form-control-lg fs-6"
                                />
                            </Form.Group>
                        </Col>
                        <Col xs={12} md={5}>
                            <Form.Group controlId="formEmail">
                                <Form.Label>Email</Form.Label>
                                <Form.Control
                                    name="email"
                                    type="email"
                                    placeholder="Your Email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="form-control-lg fs-6"
                                    required
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row className="justify-content-center mt-4">
                        <Col xs="auto">
                            <Button variant="dark" type="submit" className="py-2 px-4 mt-4">
                                Submit
                            </Button>
                        </Col>
                    </Row>
                </Form>
            </div>
        </Container>
    );
};

export default ContactForm;
