import React, { useState } from "react";
import { Form, Button, Container, Row, Col } from "react-bootstrap";
import { FaStar } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";

const RateExhibition = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");

  return (
    <Container className="d-flex justify-content-center align-items-center vh-100">
      <div className="border p-4 shadow rounded" style={{ width: "400px", textAlign: "center" }}>
        <h5 className="mb-3">Rate an exhibition</h5>
        <Form>
          <Form.Group className="mb-3" controlId="name">
            <Form.Label className="fw-bold">Name</Form.Label>
            <Form.Control type="text" placeholder="Enter name" />
          </Form.Group>
          <Form.Group className="mb-3">
            <div className="d-flex justify-content-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <FaStar
                  key={star}
                  size={24}
                  className="mx-1"
                  color={star <= (hover || rating) ? "#ffc107" : "#e4e5e9"}
                  onMouseEnter={() => setHover(star)}
                  onMouseLeave={() => setHover(0)}
                  onClick={() => setRating(star)}
                  style={{ cursor: "pointer" }}
                />
              ))}
            </div>
          </Form.Group>
          <Form.Group className="mb-3" controlId="comment">
            <Form.Label className="fw-bold">Comment</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
          </Form.Group>
          <Button variant="dark" className="w-100">Rate</Button>
        </Form>
      </div>
    </Container>
  );
};

export default RateExhibition;