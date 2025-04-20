import React, { useState } from "react";
import { Card, Row, Col, Form, Button } from "react-bootstrap";
import ImageUploader from "@/components/ImageUploader/ImageUploader";
import { toast } from "react-toastify";

const UserForm = ({ defaultValues = {}, onSave, onCancel, readOnly = false }) => {
  const [formData, setFormData] = useState({
    name: defaultValues?.name || "",
    email: defaultValues?.email || "",
    password: "",
    role: defaultValues?.role || "visitor",
    profilePic_url: defaultValues?.profilePic_url || "",
    profilePicFile: null,
    museum_id: defaultValues?.museum_id || "",
    is_verified: defaultValues?.is_verified || false,
    is_blocked: defaultValues?.is_blocked || false,
    failed_attempts: defaultValues?.failed_attempts || 0,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (file, previewUrl) => {
    setFormData((prev) => ({
      ...prev,
      profilePic_url: previewUrl,
      profilePicFile: file,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true); // Zaključati dugme

    const payload = new FormData();

    payload.append("name", formData.name);
    payload.append("email", formData.email);
    payload.append("password", formData.password);
    payload.append("role", formData.role);
    const museumId = typeof formData.museum_id === "string"
      ? formData.museum_id.trim()
      : formData.museum_id?.toString() ?? "";
    payload.append("museum_id", museumId);
    payload.append("is_verified", formData.is_verified ? "true" : "false");
    payload.append("is_blocked", formData.is_blocked ? "true" : "false");
    payload.append("failed_attempts", `${formData.failed_attempts}`);
    if (formData.profilePicFile) {
      payload.append("profilePic", formData.profilePicFile);
    }

    for (let pair of payload.entries()) {
      console.log(`[FORMDATA] ${pair[0]}: ${pair[1]}`);
    }

    onSave(payload)
      .then(() => {
        toast.success(defaultValues?.user_id ? "User successfully edited!" : "User successfully added!");
      })
      .catch((err) => {
        const message = err?.response?.data?.message || "Unknown Error";
        toast.error("Error: " + message);
      })
      .finally(() => {
        setIsSubmitting(false);
      });

  };

  return (
    <Card className="mb-4">
      <Card.Body>
        <Card.Title className="mb-4">
          {defaultValues?.user_id ? (readOnly ? "User Details" : "Edit User") : "Add User"}
        </Card.Title>

        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md={4} className="d-flex flex-column align-items-center">
              <ImageUploader
                imageUrl={formData.profilePic_url}
                onImageChange={handleImageChange}
              />
              <Form.Text className="text-muted mt-2">Or paste an image URL below</Form.Text>
              <Form.Control
                type="text"
                name="profilePic_url"
                value={formData.profilePic_url}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
                disabled={readOnly}
              />
            </Col>

            <Col md={8}>
              <Row className="mb-3">
                <Form.Group as={Col} md={6}>
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={readOnly}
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
                    disabled={readOnly}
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
                    required={!defaultValues?.user_id}
                    placeholder={defaultValues.user_id ? "Leave blank" : ""}
                    disabled={readOnly}
                  />
                </Form.Group>
                <Form.Group as={Col} md={6}>
                  <Form.Label>Role</Form.Label>
                  <Form.Select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    disabled={readOnly}
                  >
                    <option value="visitor">Visitor</option>
                    <option value="curator">Curator</option>
                    <option value="admin">Admin</option>
                  </Form.Select>
                </Form.Group>
              </Row>

              <Row className="mb-3">
                <Form.Group as={Col} md={6}>
                  <Form.Label>Museum ID</Form.Label>
                  <Form.Control
                    type="number"
                    name="museum_id"
                    value={formData.museum_id}
                    onChange={handleChange}
                    disabled={readOnly}
                  />
                </Form.Group>
                <Form.Group as={Col} md={6}>
                  <Form.Label>Failed Attempts</Form.Label>
                  <Form.Control
                    type="number"
                    name="failed_attempts"
                    value={formData.failed_attempts}
                    onChange={handleChange}
                    disabled={readOnly}
                  />
                </Form.Group>
              </Row>

              <Row className="mb-4">
                <Form.Group as={Col} md={6}>
                  <Form.Check
                    type="checkbox"
                    label="Verified"
                    name="is_verified"
                    checked={formData.is_verified}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        is_verified: e.target.checked,
                      }))
                    }
                    disabled={readOnly}
                  />
                </Form.Group>
                <Form.Group as={Col} md={6}>
                  <Form.Check
                    type="checkbox"
                    label="Blocked"
                    name="is_blocked"
                    checked={formData.is_blocked}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        is_blocked: e.target.checked,
                      }))
                    }
                    disabled={readOnly}
                  />
                </Form.Group>
              </Row>

              <div className="d-flex justify-content-end">
                <Button variant="secondary" className="me-2" onClick={onCancel}>
                  Close
                </Button>
                {!readOnly && (
                  <Button variant="success" type="submit" disabled={isSubmitting}>
                    {defaultValues?.user_id ? "Save Changes" : "Add User"}
                  </Button>
                )}
              </div>
            </Col>
          </Row>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default UserForm;
