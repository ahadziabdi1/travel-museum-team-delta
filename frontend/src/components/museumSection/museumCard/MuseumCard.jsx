import React from "react";
import { Card, Row, Col, Stack, Image, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5050";

function isAbsoluteUrl(url) {
  return /^[a-z][a-z0-9+.-]*:\/\//i.test(url);
}

const MuseumCard = ({ id, name, location, image, currentPage }) => {
  const navigate = useNavigate();
  const src = image
    ? isAbsoluteUrl(image)
      ? image
      : `${API_BASE}${image}`
    : "";

  const handleViewMore = () => {
    navigate(`/museum/${id}?fromPage=${currentPage}`);
  };

  return (
    <div className="centered-content">
      <Card className="museum-card">
        <Row className="g-0 h-100">
          <Col xs={12} md={6} lg={9} className="p-0">
            <div className="image-container">
              <Image
                src={src}
                alt="Museum Visual"
                className="museum-image"
              />
            </div>
          </Col>

          <Col
            xs={12}
            md={6}
            lg={3}
            className="p-3 d-flex flex-column justify-content-between"
          >
            <Stack gap={2}>
              <Card.Subtitle className="text-uppercase text-muted small">
                {location}
              </Card.Subtitle>
              <Card.Title className="fs-4 fw-bold">{name}</Card.Title>
            </Stack>

            <div className="d-flex justify-content-end mt-4">
              <Button
                className="viewMoreBtn px-3 py-2"
                onClick={handleViewMore}
                variant="custom"
              >
                View More
              </Button>
            </div>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default MuseumCard;