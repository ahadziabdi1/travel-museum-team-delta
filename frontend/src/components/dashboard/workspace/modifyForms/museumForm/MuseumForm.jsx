import React, { useState } from "react";
import {
  Card,
  Row,
  Col,
  Form,
  Button,
  FloatingLabel
} from "react-bootstrap";
import ImageUploader from "@/components/ImageUploader/ImageUploader";
import { toast } from "react-toastify";

const MuseumForm = ({ defaultValues = {}, onSave, onCancel, readOnly = false }) => {
  const isNew = !defaultValues.museum_id;

  const [formData, setFormData] = useState({
    museum_name: defaultValues.museum_name || "",
    museum_location: defaultValues.museum_location || "",
    website: defaultValues.website || "",
    contact: defaultValues.contact || "",
    museum_description: defaultValues.museum_description || "",
    latitude: defaultValues.latitude || "",
    longitude: defaultValues.longitude || "",
    museumPic_url: defaultValues.museumPic_url || "",
    museumPicFile: null
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  //commmon sto handluje izmeje genericno + wrapper prop proslijedim dodatnu funkciju, wrapper koji ce handlati promjene, museumform pozove "kostur"
  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (file, previewUrl) => {
    setFormData(prev => ({
      ...prev,
      museumPic_url: previewUrl,
      museumPicFile: file
    }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload = new FormData();
    payload.append("museum_name", formData.museum_name);
    payload.append("museum_location", formData.museum_location);
    payload.append("website", formData.website);
    payload.append("contact", formData.contact);
    payload.append("museum_description", formData.museum_description);
    payload.append("latitude", formData.latitude);
    payload.append("longitude", formData.longitude);

    if (formData.museumPicFile) {
      payload.append("museumPic", formData.museumPicFile);
    } else if (formData.museumPic_url) {
      payload.append("museumPic_url", formData.museumPic_url);
    }

    // debug log
    for (let [key, value] of payload.entries()) {
      console.log("→ FormData:", key, value);
    }

    try {
      await onSave(payload);
      toast.success(isNew ? "Museum added!" : "Museum updated!");
    } catch (err) {
      toast.error(err?.response?.data?.error || "Error saving museum");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="mb-4">
      <Card.Body>
        <Card.Title className="mb-4 fw-bold">
          {isNew ? "Add Museum" : readOnly ? "Museum Details" : "Edit Museum"}
        </Card.Title>

        <Form onSubmit={handleSubmit}>
          <Row className="stretch-row d-flex align-items-stretch py-3">
            {/* IMAGE UPLOADER */}
            <Col md={4} className="stretch-col d-flex flex-column px-3">
              <div className="image-upload-container flex-grow-1 d-flex align-items-center justify-content-center">
                <ImageUploader
                  imageUrl={formData.museumPic_url}
                  onImageChange={handleImageChange}
                  readOnly={readOnly}
                />
              </div>
              {!readOnly && !formData.museumPicFile && (
                <Form.Control
                  type="text"
                  name="museumPic_url"
                  value={formData.museumPic_url}
                  onChange={handleChange}
                  placeholder="Paste image URL…"
                  className="mt-2"
                />
              )}
            </Col>

            {/* INPUT FIELDS */}
            <Col md={8} className="stretch-col d-flex flex-column px-3">
              <Row className="mb-3">
                <Form.Group as={Col} md={6}>
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    name="museum_name"
                    value={formData.museum_name}
                    onChange={handleChange}
                    required
                    disabled={readOnly}
                  />
                </Form.Group>
                <Form.Group as={Col} md={6}>
                  <Form.Label>Location</Form.Label>
                  <Form.Control
                    name="museum_location"
                    value={formData.museum_location}
                    onChange={handleChange}
                    disabled={readOnly}
                  />
                </Form.Group>
              </Row>

              <Row className="mb-3">
                <Form.Group as={Col} md={4}>
                  <Form.Label>Latitude</Form.Label>
                  <Form.Control
                    name="latitude"
                    value={formData.latitude}
                    onChange={handleChange}
                    disabled={readOnly}
                  />
                </Form.Group>
                <Form.Group as={Col} md={4}>
                  <Form.Label>Longitude</Form.Label>
                  <Form.Control
                    name="longitude"
                    value={formData.longitude}
                    onChange={handleChange}
                    disabled={readOnly}
                  />
                </Form.Group>
                <Form.Group as={Col} md={4}>
                  <Form.Label>Website</Form.Label>
                  <Form.Control
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    disabled={readOnly}
                  />
                </Form.Group>
              </Row>

              <Row className="mb-0">
                <Form.Group as={Col}>
                  <Form.Label>Contact</Form.Label>
                  <Form.Control
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    disabled={readOnly}
                  />
                </Form.Group>
              </Row>
            </Col>
          </Row>

          {/* DESCRIPTION BELOW */}
          <Row className="mb-3 mt-2">
            <Col>
              <FloatingLabel controlId="museum_description" label="Description">
                <Form.Control
                  as="textarea"
                  name="museum_description"
                  value={formData.museum_description}
                  onChange={handleChange}
                  disabled={readOnly}
                  maxLength={400}
                  className="form-control-lg"
                  rows={3}
                />
              </FloatingLabel>
            </Col>
          </Row>

          {/* ACTION BUTTONS */}
          <Row>
            <Col className="d-flex justify-content-end gap-2">
              {readOnly ? (
                <Button variant="secondary" onClick={onCancel}>
                  Close
                </Button>
              ) : (
                <>
                  <Button variant="secondary" onClick={onCancel}>
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="btn-brown"
                    disabled={isSubmitting}
                  >
                    {isNew ? "Add Museum" : "Save Changes"}
                  </Button>
                </>
              )}
            </Col>
          </Row>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default MuseumForm;
