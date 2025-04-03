import React from "react";
import { useParams } from "react-router-dom";
import { Container, Row, Col, Alert } from "react-bootstrap";
import exhibitions from "../data/exhibitions";
import ExhibitionDetails from "../components/exhibition/exhibitionDetails/ExhibitionDetails";

// import GalleryGrid from "../components/GalleryGrid";
// import RateExhibition from "../components/RateExhibition";

const ExhibitionDetailsPage = () => {
  const { id } = useParams();
  console.log("ID from URL: ", id);

  const exhibition = exhibitions.find((ex) => ex.id === id);
  console.log("Found exhibition: ", exhibition);

  if (!exhibition) {
    return (
      <Container className="mt-4">
        <Alert variant="danger">Exhibition not found.</Alert>
      </Container>
    );
  }

  return (
    <Container className="exhibitionBlock p-3">
      <Row>
          <ExhibitionDetails exhibition={exhibition} />
      </Row>
      <Row>
        {/* <GalleryGrid exhibition={exhibition} /> */}
      </Row>
      <Row>
        {/* <RateExhibition /> */}
      </Row>
    </Container>
  );
};

export default ExhibitionDetailsPage;
