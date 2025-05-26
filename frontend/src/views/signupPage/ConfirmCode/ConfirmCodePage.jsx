import React, { useState, useEffect } from 'react';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';
import { toast, ToastContainer } from 'react-toastify';
import { verifyCode } from '../../../api/UserApi';
import { useNavigate, useLocation } from 'react-router-dom';
import TitleText from '@/components/common/sectionTitle/SectionTitle';

const ConfirmCodePage = () => {
  const [code, setCode] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;

  useEffect(() => {
    if (!email) {
      toast.error('No email provided. Please register again.');
      navigate('/signup');
    } 
  }, [email, navigate]);

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    await verifyCode({ email, code });
    toast.success('Email verified successfully! Redirecting...', {
      autoClose: 2000 
    });
    setTimeout(() => {
      navigate('/signin');
    }, 2000);
  } catch (err) {
    console.error('Verification error:', err);
    toast.error('Invalid or expired code.', {
      autoClose: 3000
    });
  }
};


  if (!email) return null;

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />

      <Container fluid className="d-flex justify-content-center align-items-center vh-100 register_container">
        <Row className="shadow-lg bg-white rounded p-4 d-flex align-items-center registerBox">
          <Col md={6} className="d-flex justify-content-center align-items-center">
            <img
              src="src/assets/images/register.jpg"
              alt="Verification Illustration"
              className="img-fluid rounded image-placeholder"
            />
          </Col>

          <Col md={6} className="p-4 d-flex flex-column align-items-center">
            <TitleText className="text-center mb-4 welcomeText1 font-family-sans-serif">
              Verify Your Email
            </TitleText>

            <Form onSubmit={handleSubmit} className="w-100">
              <Form.Group controlId="reg_code" className="mb-3">
                <Form.Label className="form-label">Verification Code</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter your code"
                  className="form-control-custom"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                />
              </Form.Group>

              <Button type="submit" className="w-100 registerButton">
                Confirm Code
              </Button>
              <Button type="button" className="w-100 back_register mt-3" onClick={() => navigate('/signup')}>
                Back
              </Button>
              <ToastContainer position="top-right" autoClose={3000} theme="colored" />
            </Form>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default ConfirmCodePage;
