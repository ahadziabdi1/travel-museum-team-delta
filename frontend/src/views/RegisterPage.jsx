"use client";
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col } from 'react-bootstrap';
import RegisterForm from '../components/RegisterForm';
import styles from "../styles/Register.module.css";


const RegisterPage = () => {
  return (
    <Container fluid className={`d-flex justify-content-center align-items-center vh-100 register-container  ${styles.registerContainer}`}>
      <Row className={`shadow-lg bg-white rounded p-4 d-flex align-items-center register-box" ${styles.registerBox}`}>
        {/* Left Image Container */}
        <Col md={6} className="d-flex justify-content-center align-items-center">
          <img
            src="/images/register.jpg"
            alt="Register Illustration"
            className="img-fluid rounded image-placeholder"
          />
        </Col>

        {/* Right Form Container */}
        <Col md={6} className="p-4 d-flex flex-column align-items-center">
          <h2 className={`text-center mb-4 ${styles.welcomeText} font-family-sans-serif`}>Begin Your Adventure</h2>
          <RegisterForm />
        </Col>
      </Row>
    </Container>
  );
};

export default RegisterPage;
