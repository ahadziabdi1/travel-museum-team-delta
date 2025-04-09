"use client";
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col } from 'react-bootstrap';
import LoginForm from '../components/SignInForm';
import styles from '../styles/Login.module.css';

const LoginPage = () => {
  return (
    <Container fluid className={`d-flex justify-content-center align-items-center vh-100 ${styles.loginContainer}`}>
      <Row className={`shadow-lg bg-white rounded p-4 d-flex align-items-center ${styles.loginBox}`}>
        {/* Left Image Container */}
        <Col md={6} className="d-flex justify-content-center align-items-center">
          <img
            src="/src/assets/images/image7.jpg"
            alt="Login Illustration"
            className={`img-fluid rounded ${styles.imagePlaceholder}`}
          />
        </Col>

        {/* Right Form Container */}
        <Col md={6} className="p-4 d-flex flex-column align-items-center">
          <h2 className={`text-center mb-4 ${styles.welcomeText}`}>Welcome Back!</h2>
          <LoginForm />
        </Col>
      </Row>
    </Container>
  );
};

export default LoginPage;
