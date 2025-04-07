import React from "react";
import { useNavigate } from "react-router-dom";
import paintings from "../../data/Paintings";
import { Container, Row, Col, Button, Image, Card } from "react-bootstrap";

const GalleryGrid = ({ exhibition }) => {
  const navigate = useNavigate();

  const handleImageClick = (imageUrl) => {
    const painting = paintings.find((p) => p.image_url === imageUrl);
    painting
      ? navigate(`/painting/${painting.painting_id}`)
      : alert("No details found for this painting.");
  };

  return (
    <Container className="d-flex justify-content-center">
      <Card.Body className="p-3 w-100 gallery-bg rounded-bottom">
        <Card.Body className="d-flex align-items-center w-100 dark-text">
          <Card.Title className="fw-bold">Paintings</Card.Title>{" "}
        </Card.Body>
        <Row className="py-3 justify-content-center">
          {exhibition.images.slice(0, 8).map((image, index) => (
            <Col
              key={index}
              className="px-2 py-2 d-flex justify-content-center painting-col"
              onClick={() => handleImageClick(image)}
            >
              <Image
                src={image}
                alt={`Painting ${index + 1}`}
                fluid
                rounded
                className="shadow-sm object-fit-cover painting"
              />
            </Col>
          ))}
        </Row>
        <Col className="d-flex justify-content-end">
          <Button
            variant="custom"
            className="mt-3 viewMoreBtn dark-text"
            onClick={() => navigate(`/all-paintings`)}
          >
            View More
          </Button>
        </Col>
      </Card.Body>
    </Container>
  );
};

export default GalleryGrid;
