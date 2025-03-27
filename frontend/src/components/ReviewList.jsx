import React from "react";
import { Card, Container, ListGroup } from "react-bootstrap";
import { FaStar } from "react-icons/fa";

const ReviewList = ({ submittedRatings }) => {
  return (
    <Container className="d-flex flex-column align-items-start p-3 pt-5 w-100 text-color">
      <Card.Body className="d-flex justify-content-between align-items-center w-100 fw-bold mb-3">
        <Card.Title className="pt-3">Previous Reviews</Card.Title>{" "}
      </Card.Body>
      <ListGroup variant="flush" className="w-100">
        {submittedRatings.length === 0 ? (
          <ListGroup.Item className="p-4 text-start">
            No reviews available.
          </ListGroup.Item>
        ) : (
          submittedRatings.map((review, index) => (
            <div key={index} className="mb-4">
              <div className="d-flex align-items-center mb-2">
                <Card.Subtitle className="me-1">
                  {review.userName}
                </Card.Subtitle>
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    size={16}
                    color={i < review.rating ? "#ffc107" : "#e4e5e9"}
                  />
                ))}
              </div>
              <Card
                className="p-3 border rounded commentForm"
                style={{ backgroundColor: "##fcfbf4" }}
              >
                <Card.Text className="text-muted">{review.comment}</Card.Text>
              </Card>
            </div>
          ))
        )}
      </ListGroup>
    </Container>
  );
};

export default ReviewList;
