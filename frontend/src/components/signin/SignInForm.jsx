import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import { Eye, EyeSlash } from 'react-bootstrap-icons';
import { validateEmail } from '@/data/ValidateEmail.js';

const SignInForm = () => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const error = validateEmail(email);
    setEmailError(error);

    if (!error) {
      console.log("Form submitted with:", { email, password });
    }
  };

  return (
    <Form onSubmit={handleSubmit} className="w-100">
      <Form.Group controlId="formEmail" className="mb-3">
        <Form.Label>Email</Form.Label>
        <Form.Control
          type="email"
          placeholder="Enter your email"
          className="form-control-custom"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {emailError && <p className="text-danger">{emailError}</p>}
      </Form.Group>

      <Form.Group controlId="formPassword" className="mb-3 position-relative">
        <Form.Label>Password</Form.Label>
        <div className="d-flex align-items-center position-relative">
          <Form.Control
            type={passwordVisible ? "text" : "password"}
            placeholder="Enter your password"
            className="form-control-custom"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button
            variant="link"
            className="position-absolute end-0 me-2 password-toggle"
            onClick={() => setPasswordVisible(!passwordVisible)}
          >
            {passwordVisible ? <EyeSlash size={20} /> : <Eye size={20} />}
          </Button>
        </div>
      </Form.Group>

      <Form.Group className="d-flex justify-content-between align-items-center mb-2 w-100">
<<<<<<< HEAD
        <Form.Check 
          type="checkbox" 
          label="Remember me" 
=======
        <Form.Check
          type="checkbox"
          label="Remember me"
>>>>>>> 640a64b59d3a45b15625e4473e3a9ce9f88b34f2
          className='remember_me'
        />
        <a href="#" className="text-decoration-none forgPassword" >Forgot password?</a>
      </Form.Group>

<<<<<<< HEAD
      <Button type="submit" className="w-100 sign_in">Sign in</Button>
=======
      <Button as="a" href="/" className="w-100 sign_in">
        Sign in
      </Button>

>>>>>>> 640a64b59d3a45b15625e4473e3a9ce9f88b34f2

      <p className="text-center mt-3 dont_have_account">
        Don't have an account? <a href="/signup" className="text-decoration-none signUpLink">Sign up</a>
      </p>
    </Form>
  );
};

export default SignInForm;
