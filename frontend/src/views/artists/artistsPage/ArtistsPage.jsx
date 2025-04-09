import React, { useState, useEffect } from "react";
import ArtistCard from "../../../components/artistCard/ArtistCard";
import { artistData } from "../../../data/ArtistsData";
import { Row, Col, Container } from "react-bootstrap";

function ArtistPage() {
  const [visibleCount, setVisibleCount] = useState(8);
  const [loading, setLoading] = useState(false);

  const handleScroll = () => {
    const nearBottom =
      window.innerHeight + window.scrollY >= document.body.offsetHeight - 200;

    if (nearBottom && !loading && visibleCount < artistData.length) {
      setLoading(true);
      setTimeout(() => {
        setVisibleCount((prev) => prev + 4);
        setLoading(false);
      }, 500);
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
      >
        {artistData.slice(0, visibleCount).map((artist, index) => (
          <Col key={index}>
            <ArtistCard artist={artist} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default ArtistPage;
