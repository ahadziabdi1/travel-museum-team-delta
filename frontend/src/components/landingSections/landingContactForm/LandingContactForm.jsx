import React, { useState } from "react";
import { Button, Form, Container, Row, Col } from "react-bootstrap";
import Title from "@/components/common/Title";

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
        <div className="p-4">
            {/* <Title className="text-center mb-6 mt-6 text-dark">Wanna collaborate?</Title> */}
            <Form onSubmit={handleSubmit}>
                <Container className="form-container">
                    <Row className="justify-content-center mb-4">
                        <Col xs={12} md={5} lg={5} className="mb-3 mb-md-0">
                            <Form.Group controlId="formName">
                                <Form.Control
                                    name="name"
                                    type="text"
                                    placeholder="Name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="form-control-lg fs-4"
                                />
                            </Form.Group>
                        </Col>
                        <Col xs={12} md={5} lg={5} className="mb-3 mb-md-0">
                            <Form.Group controlId="formEmail">
                                <Form.Control
                                    name="email"
                                    type="email"
                                    placeholder="Email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="form-control-lg fs-4"
                                    required
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row className="justify-content-center mb-4">
                        <Col xs={12} md={10} lg={10}>
                            <Form.Group controlId="formMessage">
                                <Form.Control
                                    name="message"
                                    as="textarea"
                                    rows={7}
                                    placeholder="Type your message..."
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="form-control-lg fs-4"
                                />
                            </Form.Group>
                        </Col>
                    </Row>
                </Container>

                <Row className="justify-content-center mt-4">
                    <Col xs="auto">
                        <Button variant="dark" type="submit" className="py-2 px-4 mt-4 btn-lg">
                            Submit
                        </Button>
                    </Col>
                </Row>
            </Form>
        </div>
    );
};

export default ContactForm;
