import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";
import { toast, ToastContainer } from "react-toastify";
import { useLocation, useNavigate } from "react-router-dom";
import API from "@/api/AxiosInstance";
import "react-toastify/dist/ReactToastify.css";

const NewPasswordForm = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const { email, code } = location.state || {};

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!newPassword || !confirmPassword) {
      toast.error("Both password fields are required.");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    try {
      await API.post("/users/reset-password", { email, code, newPassword });
      toast.success("Password updated successfully!");
      setTimeout(() => {
        navigate("/signin");
      }, 1000);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Error resetting password."
      );
    }
  };

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <Form onSubmit={handleSubmit} className="w-100">
        <Form.Group controlId="new_password" className="mb-3">
          <Form.Label>New Password</Form.Label>
          <Form.Control
            type="password"
            placeholder="Enter new password"
            className="form-control-custom"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </Form.Group>

        <Form.Group controlId="confirm_password" className="mb-3">
          <Form.Label>Confirm New Password</Form.Label>
          <Form.Control
            type="password"
            placeholder="Re-enter new password"
            className="form-control-custom"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </Form.Group>

        <Button type="submit" className="w-100 sign_in">
          Reset Password
        </Button>
        <Button type="submit" className="w-100 back_button mt-3" onClick={() => navigate("/signin")}>
          Back
        </Button>
      </Form>
    </>
  );
};

export default NewPasswordForm;
