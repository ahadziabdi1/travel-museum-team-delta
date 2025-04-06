import React from "react";
import { useParams } from "react-router-dom";
import { Container, Row, Alert } from "react-bootstrap";
import exhibitions from "../../../data/Exhibitions";
import ExhibitionDetails from "../../../components/exhibition/exhibitionDetails/ExhibitionDetails";
import GalleryGrid from "../../../components/galleryGrid/GalleryGrid";
import RateExhibition from "../../../components/rate/rateExhibition/RateExhibition";

const ExhibitionDetailsPage = () => {
  const { id } = useParams();
  console.log("ID from URL: ", id);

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
        <ExhibitionDetails exhibition={exhibition} />
      </Row>
      <Row>
        <GalleryGrid exhibition={exhibition} />
      </Row>
      <Row>
        <RateExhibition exhibition={exhibition} />
      </Row>
    </Container>
  );
};

export default ExhibitionDetailsPage;
