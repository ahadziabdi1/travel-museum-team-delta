import React, { useState } from "react";
import { Button, Form } from "react-bootstrap";
import TitleText from "../../common/SectionTitle";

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
        <div className="d-flex justify-content-center align-items-center">
            <div className="cardCustom card p-5 shadow-sm w-100">
                <TitleText className="text-center mb-3 collaborate_text">Wanna collaborate?</TitleText>
                <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3 w-50 mx-auto" controlId="formMessage">
                        <Form.Label>Message</Form.Label>
                        <Form.Control
                            name="message"
                            as="textarea"
                            rows={7}
                            placeholder="Type your message..."
                            value={formData.message}
                            onChange={handleChange}
                            className="form-control-lg"
                        />
                    </Form.Group>

                    <div className="d-flex justify-content-center gap-3">
                        <Form.Group className="w-25" controlId="formName">
                            <Form.Label>Name</Form.Label>
                            <Form.Control
                                name="name"
                                type="text"
                                placeholder="Your Name"
                                value={formData.name}
                                onChange={handleChange}
                                className="form-control-lg"
                            />
                        </Form.Group>

                        <Form.Group className="w-25" controlId="formEmail">
                            <Form.Label>Email</Form.Label>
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

                    <div className="w-100 d-flex justify-content-center mt-5">
                        <Button variant="dark" type="submit" className="py-2 px-4">
                            Submit
                        </Button>
                    </div>
                </Form>
            </div>
        </div>
    );
};

export default ContactForm;
