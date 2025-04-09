import React, { useState, useEffect } from "react";
import ArtistCard from "../../components/artistCard/ArtistCard";
import { artistData } from "../../data/ArtistsData";
import { Row, Col, Container, Spinner } from "react-bootstrap";

function ArtistPage() {
  const [visibleCount, setVisibleCount] = useState(8);  
  const [loading, setLoading] = useState(false);
  const [fadeIn, setFadeIn] = useState(true);

  const handleScroll = () => {
    const nearBottom =
      window.innerHeight + window.scrollY >= document.body.offsetHeight - 200;

    if (nearBottom && !loading && visibleCount < artistData.length) {
      setLoading(true);
      setFadeIn(false);  // Start fade-out transition for existing images
      setTimeout(() => {
        setVisibleCount((prev) => prev + 4);  // Load 4 more artists
        setLoading(false);
        setFadeIn(true);  // Start fade-in transition for new images
      }, 300);  // Reduced delay to 300ms
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [visibleCount, loading]);

  return (
    <Container fluid className="pt-3">
      <Row className="m-2">
        <Col>
          <div className="text-color fs-1">Artists</div>
        </Col>
      </Row>

      <Row
        xs={1}
        sm={2}
        md={3}
        lg={4}
        className="g-4 px-3"
        style={{
          opacity: fadeIn ? 1 : 0.8,  // Subtle fade effect for the entire Row
          transition: "opacity 0.4s ease-in-out",  // Subtle fade effect
        }}
      >
        {artistData.slice(0, visibleCount).map((artist, index) => (
          <Col
            key={index}
            style={{
              opacity: fadeIn ? 1 : 0.8,  // Fade in the newly loaded images
              transition: "opacity 0.4s ease-in-out",  // Subtle fade transition
            }}
          >
            <ArtistCard artist={artist} />
          </Col>
        ))}
      </Row>

      {loading && (
        <div className="text-center my-4">
          <Spinner animation="border" role="status" />
        </div>
      )}
    </Container>
  );
}

export default ArtistPage;
