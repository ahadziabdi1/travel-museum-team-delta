import React, { useState, useEffect, useCallback } from "react";
import {
  Form, Button, Container, Card, Spinner, Badge,
  Row, Col, Modal
} from "react-bootstrap";
import { FaStar, FaRegStar } from "react-icons/fa";
import { submitRatingToDatabase } from "@utils/submitRatingToDatabase";
import axios from 'axios';
import ReviewList from "@components/rate/reviewlist/ReviewList";
import user from '@data/User';
import PaginationComponent from "@common/paginationComponent/PaginationComponent";
import PlainCard from "@common/plainCard/PlainCard";

const RateExhibition = ({ exhibition, addRating, setReviewCount, onRatingUpdate }) => {
  const [currentUser] = useState(user);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [reviews, setReviews] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [hasRated, setHasRated] = useState(false); // NEW

  const maxCommentChars = 50;
  const starBorderColor = attemptedSubmit && rating === 0 ? "red" : "#ffffff";

  const fetchReviews = useCallback(async (page) => {
    try {
      setReviewsLoading(true);
      const [reviewsResponse, summaryResponse] = await Promise.all([
        axios.get(
          `http://localhost:5050/api/reviews/exhibition/${exhibition.exhibition_id}`,
          {
            params: {
              page: page,
              timestamp: new Date().getTime()
            }
          }
        ),
        axios.get(
          `http://localhost:5050/api/reviews/exhibition/${exhibition.exhibition_id}/summary`
        )
      ]);

      if (!reviewsResponse.data) throw new Error("No data received");

      setReviews(reviewsResponse.data.reviews);
      setTotalPages(reviewsResponse.data.totalPages);
      setReviewCount(reviewsResponse.data.reviewCount);

      if (onRatingUpdate) {
        onRatingUpdate(
          summaryResponse.data.averageRating,
          summaryResponse.data.totalReviews
        );
      }

    } catch (error) {
      console.error("Fetch error:", error);
      setModalMessage("Error loading reviews");
      setShowModal(true);
    } finally {
      setReviewsLoading(false);
    }
  }, [exhibition.exhibition_id, onRatingUpdate]);

  useEffect(() => {
    fetchReviews(currentPage);
  }, [currentPage, exhibition.exhibition_id, fetchReviews]);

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
      setHasRated(true); // NEW: mark as rated
      setRating(0);
      setHover(0);
      setComment("");
      setAttemptedSubmit(false);
      setCurrentPage(1);
      await fetchReviews(1);
      setModalMessage("Thank you for your review!");
      setShowModal(true);
    } catch (error) {
      console.error("Error submitting rating:", error);

      if (axios.isAxiosError(error) && error.response?.data?.error) {
        setModalMessage(error.response.data.error);
      } else {
        setModalMessage("An unexpected error occurred while submitting your review.");
      }
      setShowModal(true);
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

  const handleCloseModal = () => {
    setShowModal(false);
    setRating(0);
    setHover(0);
    setComment("");
    setAttemptedSubmit(false);
  };

  return (
    <Container className="d-flex flex-column text-center">
      <Modal show={showModal} onHide={handleCloseModal} centered>
        <Modal.Header closeButton className="review-header align-items-center justify-content-center dark-text border-0">
          <Modal.Title className="review-title dark-text">Review Submission</Modal.Title>
        </Modal.Header>
        <Modal.Body className="dark-text">{modalMessage}</Modal.Body>
        <Modal.Footer className="review-footer border-0">
          <Button variant="outline-secondary" onClick={handleCloseModal}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {currentUser?.is_logged &&
        currentUser?.role !== "admin" &&
        currentUser?.role !== "curator" &&
        !currentUser?.is_blocked ? (
        <Row className="flex-grow-1">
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
                          onClick={() => {
                            if (hasRated) {
                              setModalMessage("You have already submitted a review.");
                              setShowModal(true);
                              return;
                            }
                            setRating(star);
                          }}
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
          </Col>

          <Col xs={12} md={6} lg={6} className="ps-md-3 d-flex flex-column">
            <div className="flex-grow-1 d-flex flex-column justify-content-between">
              <div className="flex-grow-1 overflow-auto mt-2">
                {reviewsLoading ? (
                  <div className="text-center py-4">
                    <Spinner animation="border" variant="primary" />
                  </div>
                ) : (
                  <ReviewList submittedRatings={reviews} />
                )}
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
                {reviewsLoading ? (
                  <div className="text-center py-4">
                    <Spinner animation="border" variant="primary" />
                  </div>
                ) : (
                  <ReviewList submittedRatings={reviews} />
                )}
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
