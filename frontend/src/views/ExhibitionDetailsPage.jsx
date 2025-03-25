import React from "react";
import { useParams } from "react-router-dom";
import { Container, Row, Col, Alert } from "react-bootstrap";
import exhibitions from "../data/Exhibition";
import ExhibitionBlock from "../components/ExhibitionBlock";
import GalleryGrid from "../components/GalleryGrid";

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
    <Container className="mt-4">
      <Row>
        <Col>
          <ExhibitionBlock exhibition={exhibition} />
        </Col>
      </Row>
      <Row>
        <Col>
          <GalleryGrid exhibition={exhibition} />
        </Col>
      </Row>
    </Container>
  );
};

export default ExhibitionDetailsPage;
