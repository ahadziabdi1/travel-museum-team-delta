// ❌ REMOVE this:
// import { useLogistics } from "@/hooks/useLogistics";

import React from "react";
import { Card, Row, Col, Form, Button } from "react-bootstrap";
import SectionTitle from "@common/sectionTitle/SectionTitle";

const LogisticsForm = ({
  formData,
  handleChange,
  handleImageUpload,
  handleSubmit,
  paintingOptions,
}) => {
  return (
    <Form>
      <SectionTitle className="mb-3">Add Logistics Entry</SectionTitle>
      <Row className="mb-3">
        <Col md={6}>
          <Form.Group>
            <Form.Label>Painting</Form.Label>
            <Form.Select
              value={formData.paintingId}
              onChange={(e) => handleChange("paintingId", e.target.value)}
            >
              <option value="">Select Painting</option>
              {paintingOptions.map((painting) => (
                <option key={painting.id} value={painting.id}>
                  {painting.name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group>
            <Form.Label>Location</Form.Label>
            <Form.Control
              type="text"
              value={formData.location}
              onChange={(e) => handleChange("location", e.target.value)}
              placeholder="Enter location"
            />
          </Form.Group>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col md={6}>
          <Form.Group>
            <Form.Label>Status</Form.Label>
            <Form.Select
              value={formData.status}
              onChange={(e) => handleChange("status", e.target.value)}
            >
              <option value="">Select Status</option>
              <option value="In Transit">In Transit</option>
              <option value="Arrived">Arrived</option>
            </Form.Select>
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group>
            <Form.Label>Exhibition</Form.Label>
            <Form.Control
              type="text"
              value={formData.exhibition}
              onChange={(e) => handleChange("exhibition", e.target.value)}
              placeholder="e.g. Modern Echoes"
            />
          </Form.Group>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col md={6}>
          <Form.Group>
            <Form.Label>Storage</Form.Label>
            <Form.Control
              type="text"
              value={formData.storage}
              onChange={(e) => handleChange("storage", e.target.value)}
              placeholder="e.g. Main Storage"
            />
          </Form.Group>
        </Col>

        <Col md={6} className="d-flex align-items-center">
          <Form.Check
            type="checkbox"
            id="damaged"
            label="Is Damaged"
            checked={formData.damaged}
            onChange={(e) => handleChange("damaged", e.target.checked)}
            className="mt-3"
          />
        </Col>
      </Row>

      <Row className="mb-3">
        <Col md={6}>
          <Form.Group controlId="formFile">
            <Form.Label>Upload Image (optional)</Form.Label>
            <Form.Control type="file" onChange={handleImageUpload} />
          </Form.Group>
        </Col>
      </Row>

      <div className="text-end">
        <Button className="btn-accent mt-3" onClick={handleSubmit}>
          Add Logistics Entry
        </Button>
      </div>


    </Form>
  );
};

export default LogisticsForm;
