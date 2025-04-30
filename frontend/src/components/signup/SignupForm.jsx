import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import { Eye, EyeSlash } from 'react-bootstrap-icons';
import { validatePassword } from '@/data/ValidatePassword.js';
import { validateEmail } from '@/data/ValidateEmail.js';
import { Link, useNavigate } from 'react-router-dom'; 
import { createUser } from '../../api/UserApi.js'; 
import { toast } from 'react-toastify';

const SignUpForm = () => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const navigate = useNavigate(); // to navigate programmatically

  const handleSubmit = async (e) => {
    e.preventDefault();

    const emailError = validateEmail(email);
    setEmailError(emailError);

    const passwordError = validatePassword(password);
    setPasswordError(passwordError);

    const confirmError = password !== confirmPassword ? 'Passwords do not match' : '';
    setConfirmPasswordError(confirmError);

    if (!emailError && !passwordError && !confirmError) {
      try {
        const userData = { name, email, password };
        await createUser(userData); 
        clearForm();
        navigate('/signin'); 
        toast.success('Registration successful! Please sign in.');
      } catch (err) {
        console.error('Registration error:', err);
        toast.error('Registration failed. Please try again.'); 
      }
    }
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    setPasswordError('');
  };

  const clearForm = () => {
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setEmailError('');
    setPasswordError('');
    setConfirmPasswordError('');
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
      <Form.Group controlId="confirm_password" className="mb-3">
        <Form.Label className="form-label">Repeat Password</Form.Label>
        <Form.Control
          type="password"
          placeholder="Confirm your password"
          className="form-control-custom"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        {confirmPasswordError && <p className="text-danger">{confirmPasswordError}</p>}
      </Form.Group>

      <Button type="submit" className="w-100 registerButton">
        Register
      </Button>

      <div className="text-center mt-3">
        Already have an account?{' '}
        <Link to="/signin" className="text-decoration-none signin_text">
          Sign in
        </Link>
      </div>
    </Form>
  );
};

export default SignUpForm;
