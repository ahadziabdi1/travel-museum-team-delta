"use client";
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col } from 'react-bootstrap';
import SignUpForm from '@/components/signup/SignupForm';
import TitleText from '@/components/common/sectionTitle/SectionTitle';

const SignupPage = () => {
  return (
    <Container fluid className={`d-flex justify-content-center align-items-center vh-100 register_container`}>
      <Row className={`shadow-lg bg-white rounded p-4 d-flex align-items-center registerBox`}>
        {/* Left Image Container */}
        <Col md={6} className="d-flex justify-content-center align-items-center">
          <img
            src="src/assets/images/register.jpg"
            alt="Register Illustration"
            className="img-fluid rounded image-placeholder"
          />
        </Col>

        {/* Right Form Container */}
        <Col md={6} className="p-4 d-flex flex-column align-items-center">
          <TitleText className="text-center mb-4 welcomeText1 font-family-sans-serif">
            Begin Your Adventure
          </TitleText>
          <SignUpForm />
        </Col>
      </Row>
    </Container>
  );
};

export default SignupPage;
