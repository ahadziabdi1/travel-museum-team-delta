import React from "react";
import { Card, ListGroup, Row, Col } from "react-bootstrap";
import { FaStar } from "react-icons/fa";

const ReviewList = ({ submittedRatings = [] }) => {
  return (
    <div className="d-flex flex-column align-items-start p-2">
      <ListGroup variant="flush" className="w-100 commentForm rounded-3">
        {submittedRatings.length === 0 ? (
          <ListGroup.Item className="p-3 comment-card text-start">
            No reviews available.
          </ListGroup.Item>
        ) : (
          submittedRatings.map((review, index) => (
            <Row key={review._id || index} className="mb-4 w-100">
              <Col xs={12}>
                <Row className="align-items-center mb-2">
                  <Col className="d-flex align-items-center">
                    <Card.Subtitle className="me-2">
                      {review.userName}
                    </Card.Subtitle>
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={`review-${review._id || index}-${i}`}
                        size={16}
                        color={i < review.rating ? "#ffc107" : "#e4e5e9"}
                      />
                    ))}
                  </Col>
                </Row>
                {review.comment && (
                  <Card className="p-3 border rounded comment-card">
                    <Card.Text className="text-start m-0">
                      {review.comment}
                    </Card.Text>
                  </Card>
                )}
              </Col>
            </Row>
          ))
        )}
      </ListGroup>
    </div>
  );
};

export default ReviewList;