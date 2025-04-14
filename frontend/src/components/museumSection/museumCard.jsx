import React from "react";
import { Card, Row, Col, Stack, Image, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const MuseumCard = ({
  id,
  name,
  location,
  image,
}) => {
  const navigate = useNavigate();

  const handleViewMore = () => {
    navigate(`/museum/${id}`);
  };

  return (
    <Card className="border-0 shadow-sm rounded-3 overflow-hidden" style={{ maxWidth: "1400px", margin: "0 auto" }}>
      <Row className="g-0 h-100">
        <Col xs={12} md={6} lg={9}>
          <div
            className="w-100 h-100 d-flex justify-content-center align-items-center overflow-hidden image-container"
          >
            <Image
              src={image || "https://via.placeholder.com/600x400"}
              alt="Museum Visual"
              fluid
              className="w-100 h-100 object-fit-cover"
            />
          </div>
        </Col>

        <Col xs={12} md={6} lg={3} className="p-3 d-flex flex-column justify-content-between">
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
  );
};

export default MuseumCard;

