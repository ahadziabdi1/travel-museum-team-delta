import React from "react";
import {
  Card,
  Row,
  Col,
  Stack,
  Image,
  Button,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";




const MuseumCard = ({
  id,
  name,
  location,
  website,
  contact,
  description,
  image,
}) => {


  const navigate = useNavigate();

  const handleViewMore = () => {
    navigate(`/museum/${id}`);
  };
  return (
    <Card className="border-0 shadow-sm rounded-4 overflow-hidden bg-light">
      <Row className="g-0 h-100">
      <Col md={6}>
  <div className="image-container">
    <Image
      src={image || "https://via.placeholder.com/600x400"}
      alt="Museum Visual"
      fluid
      className="image-cover"
    />
  </div>

        </Col>

        <Col md={6} className="p-4 d-flex flex-column justify-content-between">
          <Stack gap={2}>
            <Card.Subtitle className="text-uppercase text-muted small">
              {location}
            </Card.Subtitle>

            <Card.Title className="fw-bold fs-4">{name}</Card.Title>

            <Card.Text className="dark-text small">{description}</Card.Text>
            <Card.Text className="text-muted small">{contact}</Card.Text>
          </Stack>

          <Row className="align-items-center justify-content-between mt-4">
            <Col xs="auto">
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
              >
            <Button
              className="viewMoreBtn px-3 py-2"
              onClick={handleViewMore}
              variant="custom"
            >
              View More
            </Button>
              </a>
            </Col>
          </Row>
        </Col>
      </Row>
    </Card>
  );
};

export default MuseumCard;
