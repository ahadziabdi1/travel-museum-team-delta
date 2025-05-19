import React, { useState } from "react";
import API from "@/api/AxiosInstance";
import { Form, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


const ForgotPasswordForm = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [showCodeField, setShowCodeField] = useState(false);
  const [code, setCode] = useState("");
  const [buttonText, setButtonText] = useState("Send");

  const handleLogin = async (e)  => {
    e.preventDefault();

    if (email.trim() === "") {
      toast.error("Please enter an email first!");
      return;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address!");
      return;
    }

    if (!showCodeField) {
      try {
        await API.post("/users/send-reset-code", { email });
        setShowCodeField(true);
        setButtonText("Verify Code");
        toast.success("Verification code sent to your email!");
      } catch (error) {
        console.log("Here is error", error);
        toast.error("Error sending verification code. Please try again.");
      }
    } else {
      try {
        await API.post("/users/verify-reset-code", { email, code });
        toast.success("Code verified! Redirecting to reset page...");
        setTimeout(() => {
          navigate("/reset-password", { state: { email, code } });
        }, 500); 
        return;
      } catch (error) {
        toast.error(error.response?.data?.message || "Invalid code.");
      }
    }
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

        {showCodeField && (
          <Form.Group controlId="verification_code" className="mb-3">
            <Form.Label>Verification Code</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter the code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
          </Form.Group>
        )}

        <Button type="submit" className="w-100 sign_in">
          {buttonText}
        </Button>
        
        <Button type="submit" className="w-100 mt-3 back_button" onClick={() => navigate("/signin")}>
          Back
        </Button>
      </Form>
    </>
  );
};

export default ForgotPasswordForm;
