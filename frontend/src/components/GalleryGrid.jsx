import React from "react";
import { useNavigate } from "react-router-dom";
import paintings from "../data/Paintings";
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
    <Container className="d-flex justify-content-center flex-column">
      <Card.Body className="p-4 w-100 exhibitionBlock">
        <Card.Body className="d-flex justify-content-between align-items-center w-100 fw-bold text-color">
          <Card.Title>Paintings</Card.Title>{" "}
        </Card.Body>
        <Row className="py-3 justify-content-center">
          {exhibition.images.map((image, index) => (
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
        <Col className="d-flex justify-content-end mt-3 pb-3">
          <Button
            variant="custom"
            className="mt-3 viewMoreBtn"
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
