import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Row, Alert } from "react-bootstrap";
import exhibitions from "../../../data/Exhibitions";
import ExhibitionDetails from "../../../components/exhibition/exhibitionDetails/ExhibitionDetails";
import GalleryGrid from "../../../components/galleryGrid/GalleryGrid";
import { Button } from "react-bootstrap";
import RateExhibition from "../../../components/rate/rateExhibition/RateExhibition";
import { Col } from "react-bootstrap";


const ExhibitionDetailsPage = () => {
  const { id } = useParams();
  console.log("ID from URL: ", id);


    const [showRating, setShowRating] = useState(false);
  
    const toggleRating = () => {
      setShowRating((prev) => !prev);
    };

  const exhibition = exhibitions.find((ex) => ex.exhibition_id.toString() === id);
  console.log("Found exhibition: ", exhibition);

  if (!exhibition) {
    return (
      <Container className="mt-4">
        <Alert variant="danger">Exhibition not found.</Alert>
      </Container>
    );
  }

  return (
    <Container className="p-3">
<Row>
  <Col>
    <ExhibitionDetails exhibition={exhibition} />
    <div className="d-flex justify-content-center mt-3">
      <Button variant="outline-dark" size="sm" onClick={toggleRating}>
        {showRating ? "Hide Rating Section" : "Rate This Exhibition"}
      </Button>
    </div>
    {showRating && (
      <div className="mt-4">
        <RateExhibition exhibition={exhibition} />
      </div>
    )}
  </Col>
</Row>
      <Row>
        <GalleryGrid exhibition={exhibition} />
      </Row>
    </Container>
  );
};

export default ExhibitionDetailsPage;
