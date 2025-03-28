import React, { useState, useEffect } from "react";
import {
  Form,
  Button,
  Container,
  Card,
  Spinner,
  Pagination,
} from "react-bootstrap";
import { FaStar, FaRegStar } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { dummyUser } from "../data/RateExhibitionData";
import { submitRatingToDatabase } from "../utils/mockApi";
import ReviewList from "./ReviewList";

const RateExhibition = () => {
  const [user] = useState(dummyUser);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [submittedRatings, setSubmittedRatings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const reviewsPerPage = 5;
  const maxCommentChars = 250; 

  useEffect(() => {
    const storedRatings = localStorage.getItem("submittedRatings");
    if (storedRatings) {
      setSubmittedRatings(JSON.parse(storedRatings));
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setAttemptedSubmit(true);

    if (rating === 0 || comment.trim() === "") {
      return;
    }

    if (!user) return;

    const ratingData = {
      userId: user.id,
      userName: user.name,
      rating,
      comment,
    };

    setLoading(true);

    try {
      const response = await submitRatingToDatabase(ratingData);
      if (!response || !response.message) {
        throw new Error("Invalid response from API");
      }

      const updatedRatings = [ratingData, ...submittedRatings];
      setSubmittedRatings(updatedRatings);
      localStorage.setItem("submittedRatings", JSON.stringify(updatedRatings));
    } catch (error) {
      console.error("Error submitting rating:", error);
    } finally {
      setRating(0);
      setComment("");
      setLoading(false);
      setAttemptedSubmit(false);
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
  const currentReviews = submittedRatings.slice(
    indexOfFirstReview,
    indexOfLastReview
  );
  const totalPages = Math.ceil(submittedRatings.length / reviewsPerPage);

  return (
    <Container className="d-flex flex-column align-items-center justify-content-center">
      <Card.Body className="text-center fw-bold mb-2 text-color">
        <Card.Title>Rate an exhibition</Card.Title>
      </Card.Body>
      <Card className="p-4 shadow rounded rateCard w-100 text-center">
        <Card.Body>
          {!user ? (
            <div className="alert alert-warning">
              You must be logged in to rate the exhibition.
            </div>
          ) : (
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
                        <FaStar size={24} color="#ffc107" />
                      ) : (
                        <FaRegStar
                          size={24}
                          color={
                            attemptedSubmit && rating === 0 ? "red" : "#fcfbf4"
                          }
                        />
                      )}
                    </div>
                  ))}
                </div>
              </Form.Group>
              <Form.Group className="mb-3" controlId="comment">
                <Form.Label className="text-color">Comment</Form.Label>
                <div className="position-relative">
                  <Form.Control
                    as="textarea"
                    rows={4}
                    value={comment}
                    onChange={handleCommentChange}
                    className={
                      attemptedSubmit && comment.trim() === ""
                        ? "border border-danger"
                        : ""
                    }
                  />
                  <span
                    className="position-absolute bottom-0 end-0 me-2 text-muted custom-font-size"
                  >
                    {comment.length}/{maxCommentChars}
                  </span>
                </div>
                {attemptedSubmit && comment.trim() === "" && (
                  <Form.Control.Feedback type="invalid">
                    Comment is required.
                  </Form.Control.Feedback>
                )}
                {comment.length > maxCommentChars && (
                  <Form.Text className="text-danger">
                    Comment is too long. Maximum {maxCommentChars} characters
                    allowed.
                  </Form.Text>
                )}
              </Form.Group>
              <Button
                variant="custom"
                className="w-100 rateBtn bg-transparent border-0"
                type="submit"
                disabled={loading}
              >
                {loading ? <Spinner animation="border" size="sm" /> : "Rate"}
              </Button>
            </Form>
          )}
        </Card.Body>
      </Card>

      <ReviewList submittedRatings={currentReviews} />

      {totalPages > 1 && (
        <Pagination className="mt-3 paginationBtn">
          <Pagination.Prev
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          />
          <Pagination.Item
            active={currentPage === 1}
            onClick={() => setCurrentPage(1)}
          >
            1
          </Pagination.Item>

          {currentPage > 3 && <Pagination.Ellipsis disabled />}

          {Array.from({ length: totalPages }, (_, index) => index + 1)
            .filter(
              (page) =>
                page !== 1 &&
                page !== totalPages &&
                page >= currentPage - 1 &&
                page <= currentPage + 1
            )
            .map((page) => (
              <Pagination.Item
                key={page}
                active={page === currentPage}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </Pagination.Item>
            ))}

          {currentPage < totalPages - 2 && <Pagination.Ellipsis disabled />}

          {totalPages > 1 && (
            <Pagination.Item
              active={currentPage === totalPages}
              onClick={() => setCurrentPage(totalPages)}
            >
              {totalPages}
            </Pagination.Item>
          )}

          <Pagination.Next
            disabled={currentPage === totalPages}
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
          />
        </Pagination>
      )}
    </Container>
  );
};

export default RateExhibition;
