import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import { Eye, EyeSlash } from 'react-bootstrap-icons';
import styles from '../styles/Login.module.css';  
import { validateEmail } from '../data/ValidateEmail.js';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const error = validateEmail(email);
    setEmailError(error);

    if (!error) {
      console.log("Form submitted with:", { email });
    }
  };

  return (
    <Form onSubmit={handleSubmit} className="w-100">
      <Form.Group controlId="formEmail" className="mb-3">
        <Form.Label className={styles.formLabel}>Email</Form.Label>
        <Form.Control 
          type="email" 
          placeholder="Enter your email" 
          className={styles.formControlCustom} 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          isInvalid={!!emailError}
        />
        <Form.Control.Feedback type="invalid">{emailError}</Form.Control.Feedback>
      </Form.Group>

      <Form.Group controlId="formPassword" className="mb-3 position-relative">
        <Form.Label className={styles.formLabel}>Password</Form.Label>
        <div className="d-flex align-items-center position-relative">
          <Form.Control 
            type={passwordVisible ? "text" : "password"} 
            placeholder="Enter your password" 
            className={styles.formControlCustom}
          />
          <Button 
            variant="link" 
            className={`position-absolute end-0 me-2 ${styles.passwordToggle}`} 
            onClick={() => setPasswordVisible(!passwordVisible)}
          >
            {passwordVisible ? <EyeSlash size={20} /> : <Eye size={20} />}
          </Button>
        </div>
      </Form.Group>

      <Form.Group className="d-flex justify-content-between align-items-center mb-3 w-100">
        <Form.Check 
          type="checkbox" 
          label="Remember me" 
          className={styles.formCheckLabel} 
        />
        <a href="#" className={`text-decoration-none ${styles.forgotPassword}`}>Forgot password?</a>
      </Form.Group>

      <Button type="submit" className={`w-100 ${styles.loginButton}`}>Log in</Button>

      <p className={`text-center mt-3 ${styles.signUpText}`}>
        Don't have an account? <a href="#" className={`text-decoration-none ${styles.signUpLink}`}>Sign up</a>
      </p>
    </Form>
  );
};

export default LoginForm;
