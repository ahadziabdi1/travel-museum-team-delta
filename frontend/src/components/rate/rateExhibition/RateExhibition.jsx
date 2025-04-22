import React, { useState } from "react";
import {
  Form,
  Button,
  Container,
  Card,
  Spinner,
  Badge,
  Row,
  Col,
  Modal,
} from "react-bootstrap";
import { FaStar, FaRegStar } from "react-icons/fa";
import { submitRatingToDatabase } from "@utils/submitRatingToDatabase";
import ReviewList from "@components/rate/reviewlist/ReviewList";
import user from "@data/User";
import PaginationComponent from "@common/paginationComponent/PaginationComponent";
import PlainCard from "@common/plainCard/PlainCard";

const RateExhibition = ({ exhibition, submittedRatings, addRating }) => {
  const [currentUser] = useState(user);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [showAlreadyRatedModal, setShowAlreadyRatedModal] = useState(false);

  const maxCommentChars = 50;
  const starBorderColor = attemptedSubmit && rating === 0 ? "red" : "#ffffff";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAttemptedSubmit(true);
    
    // Check if the rating or user is not present, prevent submission
    if (rating === 0 || !currentUser) return;

    const ratingData = {
      exhibition_id: exhibition.exhibition_id,
      userId: currentUser.user_id,
      userName: currentUser.name,
      rating,
      comment: comment || "", // Ensure that even if the comment is empty, it's an empty string
      date: new Date().toISOString(),
    };

    console.log(ratingData);
  
    setLoading(true);
  
    try {
      const response = await submitRatingToDatabase(ratingData);
  
      if (response?.error === "User has already reviewed this exhibition") {
        setShowAlreadyRatedModal(true);
        return;
      }
  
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
  
  const closeModal = () => {
    setShowAlreadyRatedModal(false);
  };

  const handleCommentChange = (e) => {
    const input = e.target.value;
    if (input.length <= maxCommentChars) {
      setComment(input);
    }
  };

  const getPaginatedReviews = () => {
    const pages = [];
    let page = [];
    let currentWeight = 0;

    for (let i = 0; i < submittedRatings.length; i++) {
      const review = submittedRatings[i];
      const weight = review.comment?.trim() ? 2 : 1;

      if (currentWeight + weight > 6) {
        pages.push(page);
        page = [];
        currentWeight = 0;
      }

      page.push(review);
      currentWeight += weight;
    }

    if (page.length > 0) pages.push(page);
    return pages;
  };

  const paginatedReviews = getPaginatedReviews();
  const totalPages = paginatedReviews.length;
  const currentReviews = paginatedReviews[currentPage - 1] || [];

  return (
    <Container className="d-flex flex-column text-center">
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
          </Col>

          <Col xs={12} md={6} lg={6} className="ps-md-3 d-flex flex-column">
            <div className="flex-grow-1 d-flex flex-column justify-content-between">
              <div className="flex-grow-1 overflow-auto mt-2">
                <ReviewList submittedRatings={currentReviews} />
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
                <ReviewList submittedRatings={currentReviews} />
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

      <Modal show={showAlreadyRatedModal} onHide={closeModal} centered>
  <Modal.Header closeButton>
    <Modal.Title>Oops!</Modal.Title>
  </Modal.Header>
  <Modal.Body>
    You’ve already rated this exhibition. Each user can only rate once.
  </Modal.Body>
  <Modal.Footer>
    <Button variant="secondary" onClick={closeModal}>
      Close
    </Button>
  </Modal.Footer>
</Modal>
    </Container>
  );
};

export default RateExhibition;
