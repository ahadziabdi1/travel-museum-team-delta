import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import { Eye, EyeSlash } from 'react-bootstrap-icons';
import { validatePassword } from '@/data/ValidatePassword.js';
import { validateEmail } from '@/data/ValidateEmail.js';
import { Link, useNavigate } from 'react-router-dom';
import { createUser } from '../../../api/UserApi.js';
import { toast, ToastContainer } from 'react-toastify';
import { checkPasswordPwned } from '../../../../../backend/src/utils/checkPwnedPassword.js'; 


const SignUpForm = () => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [serverErrors, setServerErrors] = useState({});
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const emailError = validateEmail(email);
    setEmailError(emailError);

    const passwordError = validatePassword(password);
    setPasswordError(passwordError);

    const confirmError = password !== confirmPassword ? 'Passwords do not match' : '';
    setConfirmPasswordError(confirmError);

    if (!emailError && !passwordError && !confirmError) {
      const isBreached = await checkPasswordPwned(password);

      if (isBreached) {
        toast.error('This password has appeared in data breaches. Please choose a more secure one.');
        return;
      }

      try {
        const userData = { name, email, password };
        const response = await createUser(userData);
        clearForm();
        toast.success('Registration successful! Please check your email for confirmation.', {
          autoClose: 2000
        });
        setTimeout(() => {
           navigate('/confirm-code', { state: { email } });
        }, 1000);
      } catch (err) {
        const fieldsWithError = err?.response?.data?.fields || [];
        const errorsObj = {};
        fieldsWithError.forEach((field) => {
          errorsObj[field] = true;
        });

        setServerErrors(errorsObj);
        toast.error('Registration failed. Please correct the highlighted fields.');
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
          className={`form-control-custom ${serverErrors.name ? 'is-invalid' : ''}`}
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (serverErrors.name) {
              setServerErrors(prev => ({ ...prev, name: false }));
            }
          }}
        />
      </Form.Group>

      <Form.Group controlId="reg_email" className="mb-3">
        <Form.Label className="form-label">Email</Form.Label>
        <Form.Control
          type="email"
          placeholder="Enter your email"
          className={`form-control-custom ${serverErrors.email ? 'is-invalid' : ''}`}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (serverErrors.email) {
              setServerErrors(prev => ({ ...prev, email: false }));
            }
          }}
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
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
    </Form>
  );
};

export default SignUpForm;
