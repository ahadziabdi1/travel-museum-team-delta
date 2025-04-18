import React, { useState } from "react";
import { Card, Row, Col, Form, Button } from "react-bootstrap";

const UserForm = ({ defaultValues = {}, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: defaultValues?.name || "",
    email: defaultValues?.email || "",
    password: "",
    role: defaultValues?.role || "visitor",
    profilePic_url: defaultValues?.profilePic_url || "",
    museum_id: defaultValues?.museum_id || "",
  });
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Card className="mb-4">
      <Card.Body>
        <Card.Title className="mb-3">
        {defaultValues?.user_id ? "Edit User" : "Add User"}
        </Card.Title>

        <Form onSubmit={handleSubmit}>
          <Row className="mb-3">
            <Form.Group as={Col} md={6}>
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group as={Col} md={6}>
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Row>

          <Row className="mb-3">
            <Form.Group as={Col} md={6}>
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder={defaultValues?.user_id ? "Leave blank to keep current" : ""}
                required={!defaultValues.user_id}
              />
            </Form.Group>

            <Form.Group as={Col} md={6}>
              <Form.Label>Role</Form.Label>
              <Form.Select
                name="role"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="visitor">Visitor</option>
                <option value="curator">Curator</option>
                <option value="admin">Admin</option>
              </Form.Select>
            </Form.Group>
          </Row>

          <Row className="mb-3">
            <Form.Group as={Col} md={6}>
              <Form.Label>Profile Picture URL</Form.Label>
              <Form.Control
                type="text"
                name="profilePic_url"
                value={formData.profilePic_url}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group as={Col} md={6}>
              <Form.Label>Museum ID</Form.Label>
              <Form.Control
                type="number"
                name="museum_id"
                value={formData.museum_id}
                onChange={handleChange}
              />
            </Form.Group>
          </Row>

          <div className="d-flex justify-content-end">
            <Button variant="secondary" className="me-2" onClick={onCancel}>
              Cancel
            </Button>
            <Button variant="success" type="submit">
              {defaultValues?.user_id ? "Save Changes" : "Add User"}
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default UserForm;
