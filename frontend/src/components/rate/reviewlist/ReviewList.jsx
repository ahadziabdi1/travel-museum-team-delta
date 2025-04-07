import React from "react";
import { Card, Container, ListGroup, Row, Col } from "react-bootstrap";
import { FaStar } from "react-icons/fa";

const ReviewList = ({ submittedRatings }) => {
  return (
    <Container> 
      {/* className="d-flex flex-column align-items-start p-2" */}
      <Card.Body className="d-flex justify-content-between align-items-center fw-bold mb-3 dark-text">
        <Card.Title className="pt-3">Previous Reviews</Card.Title>
      </Card.Body>
      <ListGroup variant="flush" className="w-100 commentForm rounded-3 p-3">
        {submittedRatings.length === 0 ? (
          <ListGroup.Item className="p-3 comment-card">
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
                {review.comment && (
                  <Card className="p-3 border rounded comment-card">
                    <Card.Text>{review.comment}</Card.Text>
                  </Card>
                )}
              </Col>
            </Row>
          ))
        )}
      </ListGroup>
    </Container>
  );
};

export default ReviewList;