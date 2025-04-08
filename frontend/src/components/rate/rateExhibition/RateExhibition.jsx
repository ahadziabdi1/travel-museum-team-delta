import React, { useState } from "react";
import { Form, Button, Container, Card, Spinner, Badge, Row, Col } from "react-bootstrap";
import { FaStar, FaRegStar } from "react-icons/fa";
import { submitRatingToDatabase } from "../../../utils/mockApi";
import ReviewList from "../reviewlist/ReviewList";
import user from '../../../data/User';
import PaginationComponent from "../../common/paginationComponent/PaginationComponent";
import PlainCard from "../../common/plainCard/PlainCard";

const RateExhibition = ({ exhibition, submittedRatings, average, addRating }) => {
  const [currentUser] = useState(user);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const reviewsPerPage = 3;
  const maxCommentChars = 100;

  const starBorderColor = attemptedSubmit && rating === 0 ? "red" : "#ffffff";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAttemptedSubmit(true);
    if (rating === 0) return;
    if (!currentUser) return;

    const ratingData = {
      exhibition_id: exhibition.exhibition_id,
      userId: currentUser.user_id,
      userName: currentUser.name,
      rating,
      comment,
      date: new Date().toISOString(),
    };
    setLoading(true);

    try {
      const response = await submitRatingToDatabase(ratingData);
      if (!response?.message) throw new Error("Invalid response from API");

      addRating(ratingData);

      setRating(0);
      setComment("");
      setAttemptedSubmit(false);
    } catch (error) {
      console.error("Error submitting rating:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCommentChange = (e) => {
    const input = e.target.value;
    if (input.length <= maxCommentChars) {
      setComment(input);
    }
  };

  const indexOfLastReview = currentPage * reviewsPerPage;
  const indexOfFirstReview = indexOfLastReview - reviewsPerPage;
  const currentReviews = submittedRatings.slice(indexOfFirstReview, indexOfLastReview);
  const totalPages = Math.ceil(submittedRatings.length / reviewsPerPage);

  return (
    <Container className="d-flex flex-column text-center">
      {currentUser?.is_logged && currentUser?.role !== "admin" && currentUser?.role !== "curator" && !currentUser?.is_blocked ? (
        <Row className="d-flex">
          <Col className="pe-md-3 pt-3">
            <PlainCard className="rateCard">
              <Card.Body>
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <div className="d-flex justify-content-center">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <div
                          key={star}
                          className="mx-1 cursor-pointer"
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHover(star)}
                          onMouseLeave={() => setHover(0)}
                        >
                          {star <= (hover || rating) ? (
                            <FaStar size={24} color={"#ffc107"} />
                          ) : (
                            <FaRegStar size={24} color={starBorderColor} />
                          )}
                        </div>
                      ))}
                    </div>
                    {attemptedSubmit && rating === 0 && (
                      <div className="text-danger small mt-1">Please select a rating</div>
                    )}
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="comment">
                    <Form.Label className="light-text">Comment</Form.Label>
                    <div className="position-relative">
                      <Form.Control
                        as="textarea"
                        rows={4}
                        value={comment}
                        onChange={handleCommentChange}
                        className="form-control no-resize"
                        placeholder="Share your thoughts about this exhibition..."
                      />
                      <Badge bg="none" className="position-absolute bottom-0 end-0 count-text">
                        {comment.length}/{maxCommentChars}
                      </Badge>
                    </div>
                  </Form.Group>

                  <Button
                    variant="custom"
                    className="w-100 light-text rateBtn border-0"
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? <Spinner animation="border" size="sm" /> : "Rate"}
                  </Button>
                </Form>
              </Card.Body>
            </PlainCard>
          </Col>

          <Col xs={12} md={6} lg={6} className="ps-md-3">
            <ReviewList submittedRatings={currentReviews} />
            {totalPages > 1 && (
              <div className="d-flex justify-content-center mt-4">
                <PaginationComponent
                  totalPages={totalPages}
                  currentPage={currentPage}
                  setCurrentPage={setCurrentPage}
                />
              </div>
            )}

          </Col>
        </Row>
      ) : (
        <Row>
          <Col xs={12}>
            <ReviewList submittedRatings={currentReviews} />
            {totalPages > 1 && (
              <div className="d-flex justify-content-center mt-4">
                <PaginationComponent
                  totalPages={totalPages}
                  currentPage={currentPage}
                  setCurrentPage={setCurrentPage}
                />
              </div>
            )}
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default RateExhibition;