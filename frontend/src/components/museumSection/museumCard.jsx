import React from "react";
import { Card, Row, Col, Stack, Image, Button } from "react-bootstrap";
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
    <Card className="border-0 shadow-sm rounded-3 overflow-hidden">
      <Row className="g-0 h-100">
        <Col xs={12} md={12} lg={6}>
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

        <Col xs={12} md={12} lg={6} className="p-4 d-flex flex-column justify-content-between">
          <Stack gap={2}>
            <Card.Subtitle className="text-uppercase text-muted small">
              {location}
            </Card.Subtitle>

            <Card.Title className="fw-bold fs-4">{name}</Card.Title>

            <Card.Text className="dark-text small mb-2">
              {description.length > 200 ? `${description.slice(0, 200)}...` : description}
            </Card.Text>

            {typeof window !== "undefined" && /Mobi|Android/i.test(window.navigator.userAgent) ? (
              <Card.Link
                href={`tel:${contact}`}
                className="text-muted small mb-0 text-decoration-underline cursor-pointer"
              >
                {contact}
              </Card.Link>
            ) : (
              <Card.Text
                className="contact-link text-muted small mb-0 text-decoration-underline cursor-pointer"
                onClick={() => {
                  navigator.clipboard.writeText(contact);
                  alert("Phone number copied to clipboard!");
                }}
              >
                {contact}
              </Card.Text>
            )}

            <Card.Link
              href={website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted small m-0 website-link"
            >
              Visit Museum Page
            </Card.Link>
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

