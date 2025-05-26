import React, { useState } from "react";
import API from "@/api/AxiosInstance";
import { Form, Button } from "react-bootstrap";
import { Eye, EyeSlash } from "react-bootstrap-icons";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


const SignInForm = () => {
  const [email, setEmail] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please fill in all fields.");
      return;
    }

    try {
      const res = await API.post("/auth/login", {
        email,
        password,
        rememberMe
      });

      const userData = res.data?.data;

      if (userData?.token) {
        // Check if the user is verified
        if (!userData.is_verified) {
          toast.error("Your account is not verified. Please check your email for the verification code.");
          return;  // Prevent login
        }

        localStorage.setItem("token", userData.token);
        localStorage.setItem("user", JSON.stringify(userData));

        setTimeout(() => {
          navigate("/");
          window.location.reload();
        });
      } else {
        toast.error("Invalid credentials! Please try again.");
      }

    } catch (err) {
      console.error(err);

      const status = err.response?.status;
      const message = err.response?.data?.message || "Something went wrong";

      if (status === 403) {
        toast.error(message); 
      } else if (status === 404 && message === "Invalid credentials") {
        toast.warning("Invalid credentials! Please try again.");
      } else if (status === 404 && message === "Invalid email") {
        toast.warning("This email is not registered.");
      } else {
        toast.error("Server error or unexpected issue!");
      }
    }

  };
  const handleGoogleLogin = () => {
    window.open("http://localhost:5050/api/auth/google", "_self");
  };
  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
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
          <Form.Check
            type="checkbox"
            label="Remember me"
            className="remember_me"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
          />
          <Link to="/forgot-password" className="text-decoration-none forgPassword">
            Forgot password?
          </Link>
        </Form.Group>

        <Button type="submit" className="w-100 sign_in">
          Sign in
        </Button>
        <div className="text-center my-2 text-muted">or</div>

        <Button
          variant="light"
          className="w-100 border d-flex align-items-center justify-content-center"
          onClick={handleGoogleLogin}
        >
          <img
            src="https://developers.google.com/identity/images/g-logo.png"
            alt="Google Logo"
            style={{ width: "20px", marginRight: "10px" }}
          />
          Sign in with Google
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