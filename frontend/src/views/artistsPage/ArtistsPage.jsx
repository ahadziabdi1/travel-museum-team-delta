import React from "react";
import ArtistCard from "../../components/artistCard/ArtistCard";
import { artistData } from "../../data/ArtistsData";
import { Row, Col, Container } from "react-bootstrap";

function ArtistPage() {
  return (
    <Container fluid className="pt-5">
      <div className="text-center mb-4">
        <h1 className="text-color">Artists</h1>
      </div>

      <Row xs={1} sm={2} md={3} lg={4} className="g-4 px-5">
        {artistData.map((artist, index) => (
          <Col key={index}>
            <ArtistCard artist={artist} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default ArtistPage;
