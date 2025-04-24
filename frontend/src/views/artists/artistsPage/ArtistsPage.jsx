import React, { useState } from "react";
import ArtistCard from "@/components/artistCard/ArtistCard";
import { artistData } from "@data/ArtistsData";
import { Row, Col, Container } from "react-bootstrap";
import PageTitle from "@/components/common/PageTitle";
import PaginationComponent from "@components/common/paginationComponent/PaginationComponent"

const ARTISTS_PER_PAGE = 20;

function ArtistPage() {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(artistData.length / ARTISTS_PER_PAGE);
  const startIndex = (currentPage - 1) * ARTISTS_PER_PAGE;
  const currentArtists = artistData.slice(startIndex, startIndex + ARTISTS_PER_PAGE);

  return (
    <Container fluid className="pt-3">
      <Row className="m-2">
        <Col>
          <PageTitle className="fs-1">Artists</PageTitle>
        </Col>
      </Row>

      <Row xs={1} sm={2} md={3} lg={4} className="g-4 px-3">
        {currentArtists.map((artist, index) => (
          <Col key={index}>
            <ArtistCard artist={artist} />
          </Col>
        ))}
      </Row>

      {totalPages > 1 && (
        <div className="w-100 d-flex justify-content-center mt-3 mt-sm-4">
          <PaginationComponent
            totalPages={totalPages}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
        </div>
      )}
    </Container>
  );
}

export default ArtistPage;
