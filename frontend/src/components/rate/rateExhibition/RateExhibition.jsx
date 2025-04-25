import React, { useState, useEffect, useCallback } from "react";
import { Form, Button, Container, Card, Spinner, Badge, Row, Col, Modal } from "react-bootstrap";
import { FaStar, FaRegStar } from "react-icons/fa";
import { submitRatingToDatabase } from "@utils/submitRatingToDatabase";
import axios from "axios";
import ReviewList from "@components/rate/reviewlist/ReviewList";
import PaginationComponent from "@common/paginationComponent/PaginationComponent";
import PlainCard from "@common/plainCard/PlainCard";

const RateExhibition = ({ exhibition, addRating, setReviewCount, onRatingUpdate, currentUser }) => {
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
  const [hasRated, setHasRated] = useState(false);

  const maxCommentChars = 50;
  const starBorderColor = attemptedSubmit && rating === 0 ? "red" : "#ffffff";

  useEffect(() => {
    if (currentUser?.id && reviews.length > 0) {
      const userReview = reviews.find(review => review.userId === currentUser.id); // Changed user_id to id
      setHasRated(!!userReview);
    }
  }, [currentUser, reviews]);

  const fetchReviews = useCallback(async (page) => {
    try {
      setReviewsLoading(true);
      const [reviewsResponse, summaryResponse] = await Promise.all([
        axios.get(`http://localhost:5050/api/reviews/exhibition/${exhibition.exhibition_id}`, {
          params: { page, timestamp: new Date().getTime() }
        }),
        axios.get(`http://localhost:5050/api/reviews/exhibition/${exhibition.exhibition_id}/summary`)
      ]);

      setReviews(reviewsResponse.data.reviews);
      setTotalPages(reviewsResponse.data.totalPages);
      setReviewCount(reviewsResponse.data.reviewCount);

      if (onRatingUpdate) {
        onRatingUpdate(summaryResponse.data.averageRating, summaryResponse.data.totalReviews);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setModalMessage("Error loading reviews");
      setShowModal(true);
    } finally {
      setReviewsLoading(false);
    }
  }, [exhibition.exhibition_id, onRatingUpdate, setReviewCount]);

  useEffect(() => {
    fetchReviews(currentPage);
  }, [currentPage, fetchReviews]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAttemptedSubmit(true);
  
    // Extract ID from token if not in currentUser object
    const userId = currentUser?.id || (currentUser?.token && JSON.parse(atob(currentUser.token.split('.')[1])).id);
    
    console.log("User verification:", {
      currentUser,
      extractedId: currentUser?.token ? JSON.parse(atob(currentUser.token.split('.')[1])).id : null,
      finalUserId: userId
    });
  
    if (!userId) {
      console.error("Authentication Error - Missing user ID:", currentUser);
      setModalMessage("Please log in to rate exhibitions");
      setShowModal(true);
      return;
    }
  
    // Check if user has already rated
    if (hasRated) {
      setModalMessage("You have already submitted a review for this exhibition");
      setShowModal(true);
      return;
    }
  
    // Validate rating was selected
    if (rating === 0) {
      setModalMessage("Please select a rating before submitting");
      setShowModal(true);
      return;
    }
  
    // Prepare rating data
    const ratingData = {
      exhibition_id: exhibition.exhibition_id,
      userId: userId,  // Use the extracted userId
      userName: currentUser.name,
      rating,
      comment,
      date: new Date().toISOString(),
    };
  
    console.log("Submitting rating data:", ratingData);
  
    setLoading(true);
    try {
      // Submit to backend
      await submitRatingToDatabase(ratingData, currentUser.token);
      
      // Update local state
      addRating(ratingData);
      setHasRated(true);
      setRating(0);
      setComment("");
      setAttemptedSubmit(false);
      
      // Refresh reviews
      await fetchReviews(1);
      
      // Success feedback
      setModalMessage("Thank you for your review!");
      setShowModal(true);
    } catch (error) {
      console.error("Rating submission failed:", {
        error: error.response?.data || error.message,
        status: error.response?.status,
      });
      
      // User-friendly error messages
      const errorMessage = error.response?.data?.error ||
                         error.response?.data?.message ||
                         error.message ||
                         "Failed to submit review";
      
      setModalMessage(errorMessage);
      setShowModal(true);
      
      // Reset loading state but keep form data for retry
      setHasRated(false);
    } finally {
      setLoading(false);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setRating(0);
    setHover(0);
    setComment("");
    setAttemptedSubmit(false);
  };

  const renderRatingForm = () => (
    <PlainCard className="rateCard">
      <Card.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <div className="d-flex justify-content-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <div
                  key={star}
                  className="mx-1 cursor-pointer"
                  onClick={() => !hasRated && setRating(star)}
                  onMouseEnter={() => !hasRated && setHover(star)}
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
            {hasRated && (
              <div className="text-center small text-muted mt-2">
                You've already rated this exhibition
              </div>
            )}
          </Form.Group>

          <Form.Group className="mb-3" controlId="comment">
            <Form.Label className="light-text">Comment</Form.Label>
            <div className="position-relative">
              <Form.Control
                as="textarea"
                rows={4}
                value={comment}
                onChange={(e) => setComment(e.target.value.slice(0, maxCommentChars))}
                className="form-control no-resize"
                placeholder="Share your thoughts about this exhibition..."
                disabled={hasRated}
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
  );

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

      <Row className="flex-grow-1">
        {currentUser?.role === "visitor" && !currentUser?.is_blocked && (
          <Col className="pe-md-3 pt-3">{renderRatingForm()}</Col>
        )}

        <Col xs={12} md={currentUser?.role === "visitor" ? 6 : 12} className="ps-md-3 d-flex flex-column">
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
    </Container>
  );
};

export default RateExhibition;
