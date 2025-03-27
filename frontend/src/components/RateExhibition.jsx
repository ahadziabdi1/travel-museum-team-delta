import React, { useState } from "react";
import { Form, Button, Container, Card, Alert, Spinner } from "react-bootstrap";
import { FaStar } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { dummyUser } from "../data/RateExhibitionData";
import { submitRatingToDatabase } from "../utils/mockApi";

const RateExhibition = () => {
  const [user, setUser] = useState(dummyUser);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  // const [submittedRatings, setSubmittedRatings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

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

      // setSubmittedRatings((prevRatings) => [...prevRatings, ratingData]);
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
        <Card.Title className="fs-4 p-3">
          Rate an exhibition
        </Card.Title>
      </Card.Body>
      <Card
        className="p-4 shadow rounded"
        style={{ width: "400px", textAlign: "center" }}
      >
        <Card.Body>
          {!user ? (
            <Alert variant="warning">
              You must be logged in to rate the exhibition.
            </Alert>
          ) : (
            <Form onSubmit={handleSubmit}>
<Form.Group className="mb-3 text-color">
  <Form.Control
    type="text"
    className="text-color"
    value={user?.name || ""}
    disabled
    style={{
      border: "none",  
      backgroundColor: "transparent",  
      boxShadow: "none", 
    }}
  />
</Form.Group>

              <Form.Group className="mb-3">
                <div className="d-flex justify-content-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar
                      key={star}
                      size={24}
                      className="mx-1"
                      color={star <= (hover || rating) ? "#ffc107" : "#e4e5e9"}
                      onMouseEnter={() => setHover(star)}
                      onMouseLeave={() => setHover(0)}
                      onClick={() => setRating(star)}
                      style={{ cursor: "pointer" }}
                    />
                  ))}
                </div>
              </Form.Group>

              <Form.Group className="mb-3 text-color" controlId="comment">
                <Form.Label className="fw-bold">Comment</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
              </Form.Group>

              <Button
                variant="dark"
                className="w-100"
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

      <Button
        className="mt-3"
        variant="secondary"
        onClick={() => setUser(user ? null : dummyUser)}
      >
        {user ? "Logout (Simulate Guest)" : "Login (Simulate User)"}
      </Button>

      {/* Show Submitted Ratings */}
      {/* <Card className="mt-4 p-3 shadow" style={{ width: "400px" }}>
        <Card.Title className="text-center">Submitted Ratings</Card.Title>
        {submittedRatings.length === 0 ? (
          <p className="text-muted text-center">No ratings submitted yet.</p>
        ) : (
          submittedRatings.map((r, index) => (
            <Alert key={index} variant="light">
              <strong>{r.userName}</strong>: {r.rating} ★ - "{r.comment}"
            </Alert>
          ))
        )}
      </Card> */}
    </Container>
  );
};

export default RateExhibition;
