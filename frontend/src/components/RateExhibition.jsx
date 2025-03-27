import React, { useState, useEffect } from "react";
import { Form, Button, Container, Card, Alert, Spinner } from "react-bootstrap";
import { FaStar } from "react-icons/fa";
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
  const [message, setMessage] = useState("");

  useEffect(() => {
    const storedRatings = localStorage.getItem("submittedRatings");
    if (storedRatings) {
      setSubmittedRatings(JSON.parse(storedRatings));
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;

    const ratingData = {
      userId: user.id,
      userName: user.name,
      rating,
      comment,
    };

    setLoading(true);
    setMessage("");

    try {
      const response = await submitRatingToDatabase(ratingData);
      if (!response || !response.message) {
        throw new Error("Invalid response from API");
      }

      const updatedRatings = [ratingData, ...submittedRatings];
      setSubmittedRatings(updatedRatings);

      localStorage.setItem("submittedRatings", JSON.stringify(updatedRatings));

      setMessage(response.message);
      setRating(0);
      setComment("");
    } catch (error) {
      console.error("Error submitting rating:", error);
      setMessage("Failed to submit rating. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="d-flex flex-column align-items-center justify-content-center">
      <Card.Body className="text-center fw-bold mb-2 text-color">
        <Card.Title>Rate an exhibition</Card.Title>{" "}
      </Card.Body>
      <Card
        className="p-4 shadow rounded rateCard"
        style={{ width: "400px", textAlign: "center" }}
      >
        <Card.Body>
          {!user ? (
            <Alert variant="warning">
              You must be logged in to rate the exhibition.
            </Alert>
          ) : (
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <div className="d-flex justify-content-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar
                      key={star}
                      size={24}
                      className="mx-1 cursor-pointer"
                      color={star <= (hover || rating) ? "#ffc107" : "#fcfbf4"}
                      onMouseEnter={() => setHover(star)}
                      onMouseLeave={() => setHover(0)}
                      onClick={() => setRating(star)}
                    />
                  ))}
                </div>
              </Form.Group>
              <Form.Group className="mb-3" controlId="comment">
                <Form.Label className="text-color">Comment</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  id="comment"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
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

      {message && (
        <Alert className="mt-3" variant="success">
          {message}
        </Alert>
      )}

      <ReviewList submittedRatings={submittedRatings} />
    </Container>
  );
};

export default RateExhibition;
