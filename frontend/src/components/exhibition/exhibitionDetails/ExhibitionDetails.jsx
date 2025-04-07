import React, { useState } from "react";
import CustomCarousel from "../../common/carouselFade/CarouselFade";
import { Container, Card, Row, Col, Button } from "react-bootstrap";
import RateExhibition from "../../rate/rateExhibition/RateExhibition"; // import your component

const ExhibitionBlock = ({ exhibition }) => {
  const [showRating, setShowRating] = useState(false);

  const toggleRating = () => {
    setShowRating((prev) => !prev);
  };

  return (
    <Container className="border-0">
      <Card.Body className="p-3 w-100 exhibitionBlock rounded-top shadow-lg">
        <Row>
          <Col md={6} className="pe-md-3">
            <CustomCarousel images={exhibition.images} />
            <div className="d-flex justify-content-center mt-3">
              <Button variant="outline-dark" size="sm" onClick={toggleRating}>
                {showRating ? "Hide Rating Section" : "Rate This Exhibition"}
              </Button>
            </div>
          </Col>

          <Col md={6} className="p-3">
            <Card.Header className="dark-text border-0 p-0 mb-3">
              <Card.Title className="fs-4 fw-bold mb-3">{exhibition.name}</Card.Title>
              <Card.Subtitle className="small text-muted">
                Time of showing: {`${exhibition.start_date} - ${exhibition.end_date}`}
              </Card.Subtitle>
            </Card.Header>
            <Card.Text className="small text-muted">
              Location: {exhibition.city}
            </Card.Text>
            <Card.Text className="text-justify dark-text">
              {exhibition.description}
            </Card.Text>
          </Col>
        </Row>

        {/* Conditionally render RateExhibition */}
        {showRating && (
          <div className="mt-4">
            <RateExhibition exhibition={exhibition} />
          </div>
        )}
      </Card.Body>
    </Container>
  );
};

export default ExhibitionBlock;
