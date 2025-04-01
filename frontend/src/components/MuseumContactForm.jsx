import React, { useState } from "react";
import { Container, Form, Button, Image} from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const MuseumContactForm = () => {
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
        <>
        <Container className="d-flex justify-content-center align-items-center mt-5 mb-5">
            <Image 
                src="/images/google_map.png"
                alt="Contact Image"
                className="w-100 h-100 object-fit-cover rounded"
            />
        </Container>
        <Container className="my-5 d-flex justify-content-center align-items-center">
            <div className="card p-5 shadow-sm w-100">
                <h4 className="text-center mb-3 collaborate_text">Wanna collaborate?</h4>
                <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3" controlId="formMessage">
                        <Form.Label className="collaborate_text">Message</Form.Label>
                        <Form.Control
                            name="message"
                            as="textarea"
                            rows={5}
                            placeholder="Type your message..."
                            value={formData.message}
                            onChange={handleChange}
                            className="form-control-lg"
                            required
                        />
                    </Form.Group>
                    <div className="d-flex gap-3">
                        <Form.Group className="w-50" controlId="formName">
                            <Form.Label className="collaborate_text">Name</Form.Label>
                            <Form.Control
                                name="name"
                                type="text"
                                placeholder="Your Name"
                                value={formData.name}
                                onChange={handleChange}
                                className="form-control-lg"
                                required
                            />
                        </Form.Group>
                        <Form.Group className="w-50" controlId="formEmail">
                            <Form.Label className="collaborate_text">Email</Form.Label>
                            <Form.Control
                                name="email"
                                type="email"
                                placeholder="Your Email"
                                value={formData.email}
                                onChange={handleChange}
                                className="form-control-lg"
                                required
                            />
                        </Form.Group>
                    </div>
                    <div className="w-100 d-flex justify-content-end mt-4">
                        <Button variant="dark" type="submit" className="py-2 px-4">
                            Submit
                        </Button>
                    </div>
                </Form>
            </div>
        </Container>
        </>
    );
};
export default MuseumContactForm;