import React, { useState } from "react";
import axios from "axios";
import { Form, Button } from "react-bootstrap";
import { Eye, EyeSlash } from "react-bootstrap-icons";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SignInForm = () => {
  const [email, setEmail] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please fill in all fields.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5050/api/auth/login", {
        email,
        password,
      });
      console.log(res.data);
      console.log(res.user);
      const userData = res.data?.data;

      if (userData?.token) {
        localStorage.setItem("token", userData.token);
        localStorage.setItem("user", JSON.stringify(userData));
        setTimeout(() => {
          navigate("/");
          window.location.reload();
        });
      } else {
        toast.error("Login failed. Please try again.");
      }

    } catch (err) {
      console.error(err);
      setTimeout(() => {
        // window.location.reload();
        toast.error("Invalid credentials or server error!");
      }, 2000);
    }
  };

  return (
    <>
      <ToastContainer position="top-center" autoClose={1500} />
      <Form onSubmit={handleLogin} className="w-100">
        <Form.Group controlId="formEmail" className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            placeholder="Enter your email"
            className="form-control-custom"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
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
              type="button"
            >
              {passwordVisible ? <EyeSlash size={20} /> : <Eye size={20} />}
            </Button>
          </div>
        </Form.Group>

        <Form.Group className="d-flex justify-content-between align-items-center mb-2 w-100">
          <Form.Check type="checkbox" label="Remember me" className="remember_me" />
          <Link to="/forgot-password" className="text-decoration-none forgPassword">
            Forgot password?
          </Link>
        </Form.Group>

        <Button type="submit" className="w-100 sign_in">
          Sign in
        </Button>

        <div className="text-center mt-3 dont_have_account">
          Don't have an account?{" "}
          <Link to="/signup" className="text-decoration-none signUpLink">
            Sign up
          </Link>
        </div>
      </Form>
    </>
  );
};

export default SignInForm;
