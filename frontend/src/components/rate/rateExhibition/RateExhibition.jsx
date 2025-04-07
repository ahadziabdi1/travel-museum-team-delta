import React, { useState } from "react";
import { Form, Button, Container, Card, Spinner, Badge } from "react-bootstrap";
import { FaStar, FaRegStar } from "react-icons/fa";
import { submitRatingToDatabase } from "../../../utils/mockApi";
import ReviewList from "../reviewlist/ReviewList";
import user from '../../../data/User';
import PaginationComponent from "../../common/paginationComponent/PaginationComponent";
import { useRatings } from "../../../hooks/useRatings";

const RateExhibition = ({ exhibition }) => {
  const [currentUser] = useState(user);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const reviewsPerPage = 5;
  const maxCommentChars = 250;

  const {
    ratings: submittedRatings,
    addRating,
    average
  } = useRatings(exhibition.exhibition_id);

  const starBorderColor = attemptedSubmit && rating === 0 ? "#9b1c31" : "#ffffff";
  const starFillColor = (star) => (star <= (hover || rating) ? "#ffc107" : "#0f0f0f");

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
    <Container className="d-flex flex-column align-items-center justify-content-center pt-3">
      <div className="mt-3 d-flex align-items-center">
        {average > 0 && (
          <Badge className="d-flex align-items-center fs-6 average-grade py-2 px-3 rounded-3 shadow-lg">
            <FaStar className="text-warning me-1" />
            {average} ({submittedRatings.length} reviews)
          </Badge>
        )}
      </div>

      <ReviewList submittedRatings={currentReviews} />

      {totalPages > 1 && (
        <PaginationComponent
          totalPages={totalPages}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      )}
      {currentUser?.is_logged && currentUser?.role !== "admin" && currentUser?.role !== "curator" && !currentUser?.is_blocked && (
        <>
          <Card.Body className="text-center m-3 dark-text">
            <Card.Title>Rate an exhibition</Card.Title>
          </Card.Body>

          <Card className="shadow-lg rounded rateCard w-100 text-center">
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
                          <FaStar size={24} color={starFillColor(star)} />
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
                    />
                    <Badge bg="none" className="position-absolute bottom-0 end-0 count-text">
                      {comment.length}/{maxCommentChars}
                    </Badge>
                  </div>
                </Form.Group>
                <Button variant="custom" className="w-100 light-text  rateBtn border-0" type="submit" disabled={loading}>
                  {loading ? <Spinner animation="border" size="sm" /> : "Rate"}
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </>
      )}
      {/* 
      <div className="mt-3 d-flex align-items-center">
        {average > 0 && (
          <Badge className="d-flex align-items-center fs-6 average-grade py-2 px-3 rounded-3 shadow-lg">
            <FaStar className="text-warning me-1" />
            {average} ({submittedRatings.length} reviews)
          </Badge>
        )}
      </div>

      <ReviewList submittedRatings={currentReviews} />

      {totalPages > 1 && (
        <PaginationComponent
          totalPages={totalPages}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      )} */}
    </Container>
  );
};

export default RateExhibition;