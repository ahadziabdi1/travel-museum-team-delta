import React, { useState, useRef, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import { createNotification } from '@/api/NotificationsApi';
import { getCurrentUser } from '@/api/UserApi';
import { toast } from 'react-toastify';


const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5050";

const ContactForm = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [validated, setValidated] = useState(false);
    const [isEmailLocked, setIsEmailLocked] = useState(false);

    const nameRef = useRef(null);
    const emailRef = useRef(null);
    const messageRef = useRef(null);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await getCurrentUser();
                const user = res.data.data; 

                if (user?.email) {
                    setFormData((prev) => ({
                        ...prev,
                        email: user.email,
                        name: user.name || prev.name,
                    }));
                    setIsEmailLocked(true);
                }
            } catch (err) {
                console.warn('⚠️ Failed to fetch user:', err);
            }
        };

        fetchUser();
    }, []);



    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { name, email, message } = formData;

        if (!name || !email || !message) {
            setValidated(true);
            if (!name) nameRef.current?.focus();
            else if (!email) emailRef.current?.focus();
            else if (!message) messageRef.current?.focus();
            return;
        }

        const isValidEmail = /\S+@\S+\.\S+/.test(email);
        if (!isValidEmail) {
            alert('Please enter a valid email address.');
            emailRef.current?.focus();
            return;
        }

        try {
            const payload = {
                name,
                email,
                title: `Contact Form Message from ${name}`,
                message,
            };

            await createNotification(payload);
            toast.success('Your message has been sent successfully!');

            setFormData({ 
                name: isEmailLocked ? name : '',
                email: isEmailLocked ? email : '', 
                message: '' 
            });
            setValidated(false);
        } catch (error) {
            console.error('Error submitting form:', error);
            toast.error('Failed to send message. Please try again later.');
        }

    };

    return (
        <div className="text-white py-3 pt-4">
            <Container>
                <Row className="justify-content-center">
                    <Col xs={12} md={8} lg={10}>
                        <Card className="text-center p-2 shadow-lg rounded-4 min-vh-75 d-flex flex-column justify-content-center">
                            <Form onSubmit={handleSubmit} className="p-5">
                                <Row className="gx-3 gy-3 mb-4">
                                    <Col xs={12} md={6} lg={6}>
                                        <Form.Group controlId="formName">
                                            <Form.Control
                                                ref={nameRef}
                                                name="name"
                                                type="text"
                                                placeholder="Name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                className="form-control-md fs-5 border-1 border-dark py-3"
                                            />
                                        </Form.Group>
                                    </Col>
                                    <Col xs={12} md={6} lg={6}>
                                        <Form.Group controlId="formEmail">
                                            <Form.Control
                                                ref={emailRef}
                                                name="email"
                                                type="email"
                                                placeholder="Email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                className="form-control-md fs-5 border-1 border-dark py-3 bg-light text-muted"
                                                required
                                                readOnly={isEmailLocked}
                                                aria-label="Auto-filled email field"
                                            />
                                        </Form.Group>


                                    </Col>
                                </Row>

                                <Form.Group controlId="formMessage" className="mb-4">
                                    <Form.Control
                                        ref={messageRef}
                                        name="message"
                                        as="textarea"
                                        rows={7}
                                        placeholder="Type your message..."
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="form-control-md fs-5 border-1 border-dark"
                                    />
                                </Form.Group>

                                <div className="text-center">
                                    <Button
                                        variant="dark"
                                        type="submit"
                                        className="py-3 px-5 mt-1 btn-md fs-5"
                                    >
                                        Submit
                                    </Button>
                                </div>
                            </Form>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default ContactForm;
