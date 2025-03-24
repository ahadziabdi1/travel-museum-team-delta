import { useState, useRef } from 'react';
import { Button, Container, Form } from 'react-bootstrap';

function ContactForm() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [validated, setValidated] = useState(false);

    const nameRef = useRef(null);
    const emailRef = useRef(null);
    const messageRef = useRef(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const { name, email, message } = formData;

        if (!name || !email || !message) {
            setValidated(true);

            if (!name) nameRef.current.focus();
            else if (!email) emailRef.current.focus();
            else if (!message) messageRef.current.focus();

            return;
        }

        alert('Form submitted successfully!');
        
    };

    return (
        <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
            <div className="card p-2 shadow-sm w-50">
                <Form noValidate onSubmit={handleSubmit}>
                    <Form.Group className="mb-3" controlId="formName">
                        <Form.Control
                            ref={nameRef}
                            name="name"
                            type="text"
                            placeholder="Name"
                            value={formData.name}
                            onChange={handleChange}
                            isInvalid={validated && !formData.name}
                            className="form-control-lg"
                        />
                        <Form.Control.Feedback type="invalid">Name is required.</Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formEmail">
                        <Form.Control
                            ref={emailRef}
                            name="email"
                            type="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={handleChange}
                            isInvalid={validated && !formData.email}
                            className="form-control-lg"
                        />
                        <Form.Control.Feedback type="invalid">Email is required.</Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formMessage">
                        <Form.Control
                            ref={messageRef}
                            name="message"
                            as="textarea"
                            rows={5}
                            placeholder="Message"
                            value={formData.message}
                            onChange={handleChange}
                            isInvalid={validated && !formData.message}
                            className="form-control-lg"
                        />
                        <Form.Control.Feedback type="invalid">Message is required.</Form.Control.Feedback>
                    </Form.Group>

                    <div className="text-end">
                        <Button variant="primary" type="submit" className="py-2 px-4">
                            Submit
                        </Button>
                    </div>
                </Form>
            </div>
        </Container>
    );
}

export default ContactForm;
