import React, { useState } from "react";
import {
  Container,
  Card,
  Image,
  Button,
  Modal,
  Stack
} from "react-bootstrap";

import IconImageClick from "@/components/common/IconImage/IconImageClick";

const PaintingDetails = ({
  paintingPic_url,
  painting_title,
  quote,
  medium,
  dimensions,
  date,
  artist
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);

  const toggleFavorite = () => {
    setIsFavorited((prev) => !prev);
    // You could also call a prop or API here if needed
  };

  return (
    <Container className="py-5 d-flex flex-column align-items-center">
      {/* Painting Main Card */}
      <Card className="position-relative overflow-hidden border-0 rounded-4 shadow-lg w-100" style={{ maxWidth: '850px' }}>
        <Card.Img src={paintingPic_url} className="w-100 rounded-4" style={{ opacity: 0.88 }} />

        {/* Top Buttons */}
        <Card.ImgOverlay className="p-3 d-flex justify-content-between align-items-start">
          <Button variant="light" size="sm" className="rounded-circle">←</Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setIsExpanded(true)}
            className="rounded-pill px-3 fw-semibold"
          >
            ⤢ Expand
          </Button>
          <div className="d-flex gap-2">
            <Button variant="light" size="sm" className="rounded-circle">⋯</Button>
            <IconImageClick
              iconClass={isFavorited ? "bookmark-fill" : "bookmark"}
              onClick={toggleFavorite}
              className="text-white"
            />
          </div>
        </Card.ImgOverlay>

        {/* Bottom Text Overlay */}
        <Card.ImgOverlay className="d-flex flex-column justify-content-end p-4">
          <Card className="bg-dark bg-opacity-50 text-white p-3 rounded-4 border-0">
            <Card.Title className="fs-4 fw-semibold mb-2">{painting_title}</Card.Title>
            <Card.Text className="fst-italic mb-3">"{quote}"</Card.Text>
            <Card.Text className="small text-white-50 mb-1">
              Medium: {medium}
            </Card.Text>
            <Card.Text className="small text-white-50 mb-2">
              Dimensions: {dimensions}
            </Card.Text>
            <div className="text-end text-white-50 small">{date}</div>
          </Card>
        </Card.ImgOverlay>
      </Card>

      {/* Artist Info Card */}
      <Card className="mt-4 py-2 px-3 d-flex flex-row align-items-center rounded-pill shadow-sm" style={{ maxWidth: '600px' }}>
        <Image
          src={artist.picture}
          roundedCircle
          width={50}
          height={50}
          className="me-3"
        />
        <Stack className="flex-grow-1">
          <div className="fw-semibold">{artist.artist_name}</div>
          <div className="text-muted small">{artist.years}</div>
          <div className="text-muted small">{artist.location}</div>
        </Stack>
        <Button variant="light" size="sm" className="rounded-circle">⋯</Button>
      </Card>

      {/* Expand Modal */}
      <Modal
        show={isExpanded}
        onHide={() => setIsExpanded(false)}
        fullscreen
        centered
      >
        <Modal.Body className="bg-dark d-flex justify-content-center align-items-center position-relative">
          <Image
            src={paintingPic_url}
            fluid
            className="w-100"
            style={{ maxHeight: '90vh', objectFit: 'contain' }}
          />
          <Button
            variant="light"
            onClick={() => setIsExpanded(false)}
            className="position-absolute top-0 end-0 m-3"
          >
            ✕
          </Button>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default PaintingDetails;
