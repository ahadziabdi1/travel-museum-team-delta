import React, { useState, useEffect, useCallback } from "react";
import ArtistCard from "../components/ArtistCard";
import { artistData } from "../data/ArtistsData";
import { Row, Button, Card } from "react-bootstrap";
import PlainCard from "../components/PlainCard";

function ArtistPage() {
  const [currentPage, setCurrentPage] = useState(0);
  const [cardsPerPage, setCardsPerPage] = useState(4);

  const updateCardsPerPage = useCallback(() => {
    let newCardsPerPage;
    const width = window.innerWidth;
    
    if (width < 576) {
      newCardsPerPage = 2;
    } else if (width < 992) {
      newCardsPerPage = 3;
    } else {
      newCardsPerPage = 4;
    }

    setCardsPerPage((prev) => {
      if (prev !== newCardsPerPage) {
        setCurrentPage(0); // Reset to first page on change
      }
      return newCardsPerPage;
    });
  }, []);

  useEffect(() => {
    updateCardsPerPage();
    
    const handleResize = () => {
      clearTimeout(window.resizeTimeout);
      window.resizeTimeout = setTimeout(updateCardsPerPage, 200);
    };
    
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [updateCardsPerPage]);

  const totalPages = Math.ceil(artistData.length / cardsPerPage);

  const handlePrev = () => {
    setCurrentPage((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentPage((prev) => (prev === totalPages - 1 ? 0 : prev + 1));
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
            className="ms-2 btn-color chevron-button d-inline-flex justify-content-center align-items-center rounded-circle p-2 transition"
            onClick={handlePrev}
          >
            <i className="bi bi-chevron-left"></i>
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
            className="ms-2 btn-color chevron-button d-inline-flex justify-content-center align-items-center rounded-circle p-2 transition"
            onClick={handleNext}
          >
            <i className="bi bi-chevron-right"></i>
          </Button>
        </PlainCard>
      </Row>
    </PlainCard>
  );
}

export default ArtistPage;