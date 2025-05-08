import React, { useState, useEffect } from 'react';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { verifyCode } from '../../../api/UserApi';
import { useNavigate } from 'react-router-dom';
import TitleText from '@/components/common/sectionTitle/SectionTitle';

const ConfirmCodeForm = ({ email }) => {
  const [code, setCode] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    toast.info('Please enter the verification code sent to your email.');
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await verifyCode({ email, code });
      navigate('/signin');
      setTimeout(() => {
        toast.success('Email verified successfully! Please log in.');
      }, 100);
    } catch (err) {
      console.error('Verification error:', err);
      toast.error('Invalid or expired code.');
    }
  };
  

  return (
    <Container fluid className="d-flex justify-content-center align-items-center vh-100 register_container">
      <Row className="shadow-lg bg-white rounded p-4 d-flex align-items-center registerBox">
        {/* Left Image Container (if you want to add an image later) */}
        <Col md={6} className="d-flex justify-content-center align-items-center">
          <img
            src="src/assets/images/register.jpg"
            alt="Verification Illustration"
            className="img-fluid rounded image-placeholder"
          />
        </Col>

        {/* Right Form Container */}
        <Col md={6} className="p-4 d-flex flex-column align-items-center">
          <TitleText className="text-center mb-4 welcomeText1 font-family-sans-serif">
            Verify Your Email
          </TitleText>

          <Form onSubmit={handleSubmit} className="w-100">
            <Form.Group controlId="verification_code" className="mb-3">
              <Form.Label className="form-label">Verification Code</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter the 6-digit code"
                className="form-control-custom"
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
            </Form.Group>

            <Button type="submit" className="w-100 registerButton">
              Confirm Code
            </Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default ConfirmCodeForm;
