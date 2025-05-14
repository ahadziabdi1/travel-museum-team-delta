"use client";
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col } from 'react-bootstrap';
import ForgotPasswordForm from '@/components/signin/forgotPassword/ForgotPasswordForm';
import WelcomeText from '@/components/WelcomeText';

const ForgotPasswordPage = () => {
  return (
    <Container fluid className={`d-flex justify-content-center align-items-center vh-100 loginContainer `}>
      <Row className={`shadow-lg bg-white rounded p-4 d-flex align-items-center loginBox`}>
        <Col md={6} className="d-flex justify-content-center align-items-center">
          <img
            src="/src/assets/images/image7.jpg"
            alt="Login Illustration"
            className={`img-fluid rounded imagePlaceholder`}
          />
        </Col>
        <Col md={6} className="p-4 d-flex flex-column align-items-center">
          <WelcomeText text="Reset password"/>
          <ForgotPasswordForm />
        </Col>
      </Row>
    </Container>
  );
};

export default ForgotPasswordPage;
