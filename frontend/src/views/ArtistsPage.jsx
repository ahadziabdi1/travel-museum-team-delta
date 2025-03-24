import React, { useState, useEffect } from "react";
import ArtistCard from "../components/ArtistCard";
import { artistData } from "../data/ArtistsData";
import { Row, Col, Button, Card, Container } from "react-bootstrap";
import PlainCard from "../components/PlainCard";

function ArtistPage() {
  const [currentPage, setCurrentPage] = useState(0);
  const [cardsPerPage, setCardsPerPage] = useState(4);
  const [currentCards, setCurrentCards] = useState([]);

  const handleResize = () => {
    const width = window.innerWidth;
    const newCardsPerPage =
      width < 850 ? 1 : width < 1150 ? 2 : width < 1500 ? 3 : 4;
    setCardsPerPage(newCardsPerPage);
  };

  useEffect(() => {
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const startIndex = currentPage * cardsPerPage;
    setCurrentCards(artistData.slice(startIndex, startIndex + cardsPerPage));
  }, [currentPage, cardsPerPage]);

  const totalPages = Math.ceil(artistData.length / cardsPerPage);

  const handlePrev = () => {
    setCurrentPage((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentPage((prev) => (prev === totalPages - 1 ? 0 : prev + 1));
  };

  return (
    <Container fluid className="pt-5">
      <Card.Header className="px-5 bg-transparent border-0 text-color">
        <Card.Title as="h1">Artists</Card.Title>
      </Card.Header>

      {/* Responsive layout */}
      <Row className="justify-content-center align-items-center g-3">
        {/* Left Button */}
        <Col
          xs="auto"
          className="d-flex justify-content-center order-1 order-md-0"
        >
          <Button
            variant="outline-primary"
            className="btn-color chevron-button d-flex justify-content-center align-items-center rounded-circle p-2 transition"
            onClick={handlePrev}
          >
            <i className="bi bi-chevron-left"></i>
          </Button>
        </Col>

        {/* Cards */}
        <Col
          xs={12}
          md="auto"
          className="d-flex flex-wrap justify-content-center order-0 order-md-1"
        >
          {currentCards.map((artist, index) => (
            <PlainCard key={index} className="m-2">
              <ArtistCard artist={artist} />
            </PlainCard>
          ))}
        </Col>

        {/* Right Button */}
        <Col
          xs="auto"
          className="d-flex justify-content-center order-2 order-md-2"
        >
          <Button
            variant="outline-primary"
            className="btn-color chevron-button d-flex justify-content-center align-items-center rounded-circle p-2 transition"
            onClick={handleNext}
          >
            <i className="bi bi-chevron-right"></i>
          </Button>
        </Col>
      </Row>
    </Container>
  );
}

export default ArtistPage;
