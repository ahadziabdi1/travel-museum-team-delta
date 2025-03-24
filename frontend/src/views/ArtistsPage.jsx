import React, { useState } from "react";
import ArtistCard from "../components/ArtistCard";
import { artistData } from "../data/ArtistsData";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import PlainCard from "../components/ PlainCard";

function ArtistPage() {
  const [currentPage, setCurrentPage] = useState(0);
  const cardsPerPage = 4;

  const totalPages = Math.ceil(artistData.length / cardsPerPage);

  const handlePrev = () => {
    setCurrentPage(currentPage === 0 ? totalPages - 1 : currentPage - 1);
  };

  const handleNext = () => {
    setCurrentPage(currentPage === totalPages - 1 ? 0 : currentPage + 1);
  };

  const startIndex = currentPage * cardsPerPage;
  const currentCards = artistData.slice(startIndex, startIndex + cardsPerPage);

  return (
    <PlainCard>
      <Card.Header className="pt-5 px-5 bg-transparent border-0 text-color">
        <Card.Title as="h1">Artists</Card.Title>
      </Card.Header>

      <Row className="d-flex flex-row justify-content-center align-items-center p-3">
        <PlainCard className="d-flex flex-row justify-content-center align-items-center">
          <Button
            variant="outline-primary"
            className="me-2 btn-color"
            onClick={handlePrev}
          >
            <i className="bi bi-arrow-left"></i>
          </Button>

          <PlainCard className="d-flex flex-row flex-wrap justify-content-center">
            {currentCards.map((artist, index) => (
              <PlainCard key={index} className="m-2">
                <ArtistCard artist={artist} />
              </PlainCard>
            ))}
          </PlainCard>

          <Button
            variant="outline-primary"
            className="ms-2 btn-color"
            onClick={handleNext}
          >
            <i className="bi bi-arrow-right"></i>
          </Button>
        </PlainCard>
      </Row>
    </PlainCard>
  );
}

export default ArtistPage;
