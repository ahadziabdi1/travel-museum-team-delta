import React, { useState, useEffect } from "react";
import { Card, Row, Col, Form, Button } from "react-bootstrap";
import ImageUploader from "@/components/ImageUploader/ImageUploader";
import { toast } from "react-toastify";
import { getAllMuseums } from "@/api/MuseumApi";

const UserForm = ({ defaultValues = {}, onSave, onCancel, readOnly = false }) => {
  const isNew = !defaultValues.user_id;

  const [museums, setMuseums] = useState([]);
  const [formData, setFormData] = useState({
    name: defaultValues.name || "",
    email: defaultValues.email || "",
    password: "",
    role: defaultValues.role || "visitor",
    profilePic_url: defaultValues.profilePic_url || "",
    profilePicFile: null,
    museum_id: defaultValues.museum_id || "",
    is_verified: isNew ? true : defaultValues.is_verified || false,
    is_blocked: isNew ? false : defaultValues.is_blocked || false,
    failed_attempts: isNew ? 0 : defaultValues.failed_attempts || 0,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const isCurator = formData.role === "curator";

  useEffect(() => {
    getAllMuseums()
      .then((data) => setMuseums(data))
      .catch(() => toast.error("Failed to fetch museums"));
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (name === "role" && value !== "curator") {
      setFormData((prev) => ({
        ...prev,
        museum_id: "",
      }));
    }
  };

  const handleImageChange = (file, previewUrl) => {
    setFormData((prev) => ({
      ...prev,
      profilePic_url: previewUrl,
      profilePicFile: file,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
  
    const payload = new FormData();
  
    // 1️Always send the core user fields
    payload.append("name", formData.name);
    payload.append("email", formData.email);
    if (formData.password) {
      payload.append("password", formData.password);
    }
    payload.append("role", formData.role);
    // only include museum_id when curator
    payload.append("museum_id", isCurator ? formData.museum_id : "");
    payload.append("is_verified", formData.is_verified);
    payload.append("is_blocked", formData.is_blocked);
    payload.append("failed_attempts", formData.failed_attempts);
  
    // 2Then handle profile pic or URL
    if (formData.profilePicFile) {
      payload.append("profilePic", formData.profilePicFile);
    } else if (formData.profilePic_url) {
      payload.append("profilePic_url", formData.profilePic_url);
    }
  
    // Debug: now you should see all the fields
    for (let [key, value] of payload.entries()) {
      console.log("→ FormData:", key, value);
    }
  
    try {
      await onSave(payload);
      toast.success(isNew ? "Added!" : "Updated!");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Save failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="mb-4">
      <Card.Body>
        <Card.Title className="mb-4 fw-bolder">
          {defaultValues.user_id
            ? readOnly
              ? "User Details"
              : "Edit User"
            : "Add User"}
        </Card.Title>

        <Form onSubmit={handleSubmit}>
          <Row className="stretch-row">
            {/* LEFT COLUMN */}
            <Col md={3} className="stretch-col">
              <div className="image-upload-container">
                <ImageUploader
                  imageUrl={formData.profilePic_url}
                  onImageChange={handleImageChange}
                  readOnly={readOnly}
                />
              </div>
              {!readOnly && !formData.profilePic_url && (
                <Form.Control
                  type="text"
                  name="profilePic_url"
                  value={formData.profilePic_url}
                  onChange={handleChange}
                  placeholder="Paste image URL here…"
                  className="image-url-input"
                />
              )}
            </Col>

            {/* RIGHT COLUMN */}
            <Col md={9} className="stretch-col">
              <Row className="mb-3">
                <Form.Group as={Col} md={6}>
                  <Form.Label>Name</Form.Label>
                  <Form.Control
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
                    name="email"
                    type="email"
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
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    required={!defaultValues.user_id}
                    placeholder={
                      defaultValues.user_id
                        ? "Leave blank to keep current password"
                        : undefined
                    }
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
                    <option>visitor</option>
                    <option>curator</option>
                    <option>admin</option>
                  </Form.Select>
                </Form.Group>
              </Row>

              <Row className="mb-3">
                <Form.Group as={Col} md={6}>
                  <Form.Label>Museum</Form.Label>
                  <Form.Select
                    name="museum_id"
                    value={isCurator ? formData.museum_id : ""}
                    onChange={handleChange}
                    disabled={!isCurator || readOnly}
                  >
                    <option value="">Select Museum</option>
                    {Array.isArray(museums) && museums.map((museum) => (
                      <option key={museum.museum_id} value={museum.museum_id}>
                        {museum.museum_name}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Form.Group as={Col} md={6}>
                  <Form.Label>Failed Attempts</Form.Label>
                  <Form.Control
                    name="failed_attempts"
                    type="number"
                    value={formData.failed_attempts}
                    disabled
                  />
                </Form.Group>
              </Row>

              <Row className="mb-3">
                <Form.Group as={Col} md={6}>
                  <Form.Check
                    name="is_verified"
                    label="Verified"
                    checked={formData.is_verified}
                    onChange={handleChange}
                    disabled
                  />
                </Form.Group>
                <Form.Group as={Col} md={6}>
                  <Form.Check
                    name="is_blocked"
                    label="Blocked"
                    checked={formData.is_blocked}
                    onChange={handleChange}
                    disabled
                  />
                </Form.Group>
              </Row>

              {!readOnly && (
                <div className="d-flex justify-content-end gap-2">
                  <Button variant="secondary" onClick={onCancel}>
                    Close
                  </Button>
                  <Button
                    type="submit"
                    className="btn-brown"
                    disabled={isSubmitting}
                  >
                    {defaultValues.user_id ? "Save Changes" : "Add User"}
                  </Button>
                </div>
              )}
            </Col>
          </Row>

          {readOnly && (
            <div className="d-flex justify-content-end mt-3">
              <Button variant="secondary" onClick={onCancel}>
                Close
              </Button>
            </div>
          )}
        </Form>
      </Card.Body>
    </Card>
  );
};

export default UserForm;
