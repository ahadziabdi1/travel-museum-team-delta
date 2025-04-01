import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import paintings from "../data/Paintings";
import { Container, Row, Col, Button, Image, Card, Modal } from "react-bootstrap";

const GalleryGrid = ({ exhibition }) => {
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);
  const [selectedPainting, setSelectedPainting] = useState(null);

  const handleImageClick = (imageUrl) => {
    const painting = paintings.find((p) => p.image_url === imageUrl);
    if (painting) {
      setSelectedPainting(painting);
      setShowModal(true);
    } else {
      alert("No details found for this painting.");
    }
  };

  const handleCloseModal = () => setShowModal(false);

  return (
    <Container className="d-flex justify-content-center">
      <Card.Body className="p-3 w-100 exhibitionBlock">
        <Card.Body className="d-flex justify-content-between align-items-center w-100 fw-bold text-color">
          <Card.Title>Paintings</Card.Title>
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

      <Modal show={showModal} onHide={handleCloseModal} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{selectedPainting?.title || "Painting Details"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
            <Col md={6} className="d-flex">
              <Image
                src={selectedPainting?.image_url}
                alt={selectedPainting?.title}
                fluid
                className="mb-3"
                style={{ height: "400px", objectFit: "cover" }}
              />
            </Col>
            <Col md={6}>
              <Card className="mb-3 w-100">
                <Card.Body>
                  <Card.Subtitle className="mb-2 text-muted">Artist</Card.Subtitle>
                  <Card.Text>{selectedPainting?.artist_id}</Card.Text>
                  <Card.Subtitle className="mb-2 text-muted">Year</Card.Subtitle>
                  <Card.Text>{selectedPainting?.year}</Card.Text>
                  <Card.Subtitle className="mb-2 text-muted">Location</Card.Subtitle>
                  <Card.Text>{selectedPainting?.location}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Row>
            <Col>
              <Card className="mb-3">
                <Card.Body>
                  <Card.Subtitle className="mb-2 text-muted">Description</Card.Subtitle>
                  <Card.Text>{selectedPainting?.description}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default GalleryGrid;
