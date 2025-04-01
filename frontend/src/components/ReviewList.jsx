import React from "react";
import { Card, Container, ListGroup, Row, Col } from "react-bootstrap";
import { FaStar } from "react-icons/fa";

const ReviewList = ({ submittedRatings }) => {
  return (
    <Container className="d-flex flex-column align-items-start p-3 pt-5 w-100 text-color">
      <Card.Body className="d-flex justify-content-between align-items-center w-100 fw-bold mb-3">
        <Card.Title className="pt-3">Previous Reviews</Card.Title>
      </Card.Body>
      <ListGroup variant="flush" className="w-100">
        {submittedRatings.length === 0 ? (
          <ListGroup.Item className="p-4 text-start">
            No reviews available.
          </ListGroup.Item>
        ) : (
          submittedRatings.map((review, index) => (
            <Row key={index} className="mb-4">
              <Col xs={12}>
                <Row className="align-items-center mb-2">
                  <Col className="d-flex align-items-center">
                    <Card.Subtitle className="me-2">
                      {review.userName}
                    </Card.Subtitle>
                    {[...Array(5)].map((_, i) => {
                      const starColor =
                        i < review.rating ? "#ffc107" : "#e4e5e9";
                      return <FaStar key={i} size={16} color={starColor} />;
                    })}
                  </Col>
                </Row>
                <Card className="p-3 border rounded commentForm">
                  <Card.Text className="text-muted">{review.comment}</Card.Text>
                </Card>
              </Col>
            </Row>
          ))
        )}
      </ListGroup>
    </Container>
  );
};

export default ReviewList;
