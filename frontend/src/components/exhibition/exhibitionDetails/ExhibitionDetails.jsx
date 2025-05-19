import React, { useState } from "react";
import CustomCarousel from "@components/common/carouselFade/CarouselFade";
import { Container, Card, Row, Col, Button, Badge } from "react-bootstrap";
import RateExhibition from "@components/rate/rateExhibition/RateExhibition";
import { useRatings } from "@/hooks/useRatings";
import { FaStar } from "react-icons/fa";
import { getCurrentUser, isLoggedIn } from "@/data/auth";
import { normalizeUrl } from "@/utils/normalizeUrl";


const ExhibitionBlock = ({ exhibition }) => {
  const [showRating, setShowRating] = useState(false);
  const { ratings, average, addRating } = useRatings(exhibition.exhibition_id);
  const [, setReviewCount] = useState(0);
  const [averageRating, setAverageRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);

  const safeImages = exhibition.images.map(normalizeUrl);

  const toggleRating = () => setShowRating((prev) => !prev);

  const currentUser = getCurrentUser();
  const loggedIn = isLoggedIn();


  const isCustomer =
    loggedIn &&
    currentUser?.role === "visitor" &&
    currentUser?.is_verified &&
    !currentUser?.is_blocked;


  const toggleButtonLabel = showRating
    ? isCustomer
      ? "Hide Rating Section"
      : "Hide Previous Reviews"
    : isCustomer
      ? "Rate This Exhibition"
      : "Show Previous Reviews";

  const handleRatingUpdate = (newAverage, newTotalReviews) => {
    setAverageRating(newAverage);
    setTotalReviews(newTotalReviews);
  };

  return (
    <Container className="border-0 pb-3">
      <Card.Body className="p-3 w-100 exhibitionBlock rounded-3 shadow-lg">
        <Row className="flex-column flex-md-row">
          <Col xs={12} xl={6} className="pe-lg-3 mb-3 mb-md-0">
          <CustomCarousel className="rounded-3" images={safeImages} />
          </Col>
          <Col xs={12} xl={6} className="ps-md-3">
            <Card.Header className="dark-text border-0 p-0 mb-3 mt-3">
              <Card.Title className="fs-4 fw-bold mb-3">{exhibition.name}</Card.Title>
              <Card.Subtitle className="small text-muted">
                Time of showing: {`${exhibition.start_date.slice(0, 10).replace(/-/g, '/')} - ${exhibition.end_date.slice(0, 10).replace(/-/g, '/')}`}
              </Card.Subtitle>
            </Card.Header>
            <Card.Text className="small text-muted mb-2">
              Museum: {exhibition.museum}
            </Card.Text>
            <Card.Text className="small text-muted mt-1">
              Location: {exhibition.city}
            </Card.Text>
            <Card.Text className="text-justify dark-text">{exhibition.description}</Card.Text>
          </Col>
        </Row>

        <Row className="mt-3 mb-3 mx-2 g-2 align-items-center">
          <Col xs="auto">
            <Button
              variant="custom"
              size="sm"
              onClick={toggleRating}
              className="viewMoreBtn dark-text fs-6"
            >
              {toggleButtonLabel}
            </Button>
          </Col>

          {(ratings.length > 0 || totalReviews > 0) && (
            <Col xs="auto">
              <Badge className="d-flex align-items-center average-grade fs-6">
                <FaStar className="text-warning me-1" />
                {(averageRating || average).toFixed(1)} ({totalReviews || ratings.length} reviews)
              </Badge>
            </Col>
          )}
        </Row>

        {showRating && (
          <Row className="mt-4">
            <Col xs={12}>
              <RateExhibition
                exhibition={exhibition}
                addRating={addRating}
                setReviewCount={setReviewCount}
                onRatingUpdate={handleRatingUpdate}
                currentUser={currentUser}
              />
            </Col>
          </Row>
        )}
      </Card.Body>
    </Container>
  );
};

export default ExhibitionBlock;