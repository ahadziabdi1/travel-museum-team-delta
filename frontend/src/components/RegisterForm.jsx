import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import { Eye, EyeSlash } from 'react-bootstrap-icons';
import { validatePassword } from '../data/ValidatePassword.js';
import { validateEmail } from '../data/ValidateEmail.js';

const RegisterForm = () => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailError = validateEmail(email);
    setEmailError(emailError);

    const passwordError = validatePassword(password);
    setPasswordError(passwordError);

    if (!emailError && !passwordError) {
      console.log('Form submitted with:', { email, password });
      clearForm();
    }
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    setPasswordError('');
  };

  const clearForm = () => {
    setEmail('');
    setPassword('');
    setEmailError('');
    setPasswordError('');
    setName('');
  };

  return (
    <Form onSubmit={handleSubmit} className="w-100">
      <Form.Group controlId="reg_name" className="mb-3">
        <Form.Label className="form-label">Name</Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter your name"
          className="form-control-custom"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </Form.Group>

      <Form.Group controlId="reg_email" className="mb-3">
        <Form.Label className="form-label">Email</Form.Label>
        <Form.Control
          type="email"
          placeholder="Enter your email"
          className="form-control-custom"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {emailError && <p className="text-danger">{emailError}</p>}
      </Form.Group>

      <Form.Group controlId="reg_password" className="mb-3 position-relative">
        <Form.Label className="form-label">Password</Form.Label>
        <div className="d-flex align-items-center position-relative">
          <Form.Control
            type={passwordVisible ? 'text' : 'password'}
            placeholder="Enter your password"
            value={password}
            onChange={handlePasswordChange}
            className="form-control-custom"
          />
          <Button
            variant="link"
            className="position-absolute end-0 me-2 password-toggle"
            onClick={() => setPasswordVisible(!passwordVisible)}
          >
            {passwordVisible ? <EyeSlash size={20} /> : <Eye size={20} />}
          </Button>
        </div>
        {passwordError && <p className="text-danger">{passwordError}</p>}
      </Form.Group>

      <Button type="submit" className="w-100 registerButton">
        Register
      </Button>

      <p className="text-center mt-3 login-text">
        Already have an account?{' '}
        <a href="/signin" className="text-decoration-none login-link">
          Sign in
        </a>
      </p>
    </Form>
  );
};

export default RegisterForm;
