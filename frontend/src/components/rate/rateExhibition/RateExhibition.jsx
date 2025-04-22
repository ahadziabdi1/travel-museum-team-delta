import React, { useState, useEffect } from "react";
import { Form, Button, Container, Card, Spinner, Badge, Row, Col } from "react-bootstrap";
import { FaStar, FaRegStar } from "react-icons/fa";
import { submitRatingToDatabase } from "@utils/submitRatingToDatabase";
import axios from 'axios';
import ReviewList from "@components/rate/reviewlist/ReviewList";
import user from '@data/User';
import PaginationComponent from "@common/paginationComponent/PaginationComponent";
import PlainCard from "@common/plainCard/PlainCard";

const RateExhibition = ({ exhibition, addRating }) => {
  const [currentUser] = useState(user);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [reviews, setReviews] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [hasReviewed, setHasReviewed] = useState(false);

  const maxCommentChars = 50;
  const starBorderColor = attemptedSubmit && rating === 0 ? "red" : "#ffffff";

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await axios.get(`http://localhost:5050/api/reviews/exhibition/${exhibition.exhibition_id}?page=${currentPage}`);
        setReviews(response.data.reviews);
        setTotalPages(response.data.totalPages);

        if (currentUser?.user_id) {
          const reviewed = response.data.reviews.some(
            (review) => review.userName === currentUser.name
          );
          setHasReviewed(reviewed);
        }
      } catch (error) {
        console.error("Error fetching reviews:", error);
      }
    };

    fetchReviews();
  }, [currentPage, exhibition.exhibition_id, currentUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAttemptedSubmit(true);
    if (rating === 0 || !currentUser) return;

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
      setHasReviewed(true); // prevent form from showing again after submit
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

  return (
    <Container className="d-flex flex-column text-center">
      {currentUser?.is_logged &&
      currentUser?.role !== "admin" &&
      currentUser?.role !== "curator" &&
      !currentUser?.is_blocked ? (
        <Row className="flex-grow-1">
          <Col className="pe-md-3 pt-3">
            {!hasReviewed ? (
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
            ) : (
              <PlainCard className="mt-3">
                <Card.Body>
                  <p className="text-center">✅ You've already rated this exhibition. Thank you!</p>
                </Card.Body>
              </PlainCard>
            )}
          </Col>

          <Col xs={12} md={6} lg={6} className="ps-md-3 d-flex flex-column">
            <div className="flex-grow-1 d-flex flex-column justify-content-between">
              <div className="flex-grow-1 overflow-auto mt-2">
                <ReviewList submittedRatings={reviews} />
              </div>
              {totalPages > 1 && (
                <div className="pt-3 d-flex justify-content-center">
                  <PaginationComponent
                    totalPages={totalPages}
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                  />
                </div>
              )}
            </div>
          </Col>
        </Row>
      ) : (
        <Row className="flex-grow-1">
          <Col xs={12} md={6} lg={6} className="ps-md-3 d-flex flex-column">
            <div className="flex-grow-1 d-flex flex-column justify-content-between">
              <div className="flex-grow-1 overflow-auto">
                <ReviewList submittedRatings={reviews || []} />
              </div>
              {totalPages > 1 && (
                <div className="pt-3 d-flex justify-content-center">
                  <PaginationComponent
                    totalPages={totalPages}
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                  />
                </div>
              )}
            </div>
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default RateExhibition;
