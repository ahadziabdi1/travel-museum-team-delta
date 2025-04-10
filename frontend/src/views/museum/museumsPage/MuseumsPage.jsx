import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import MuseumCard from "@components/museumSection/museumCard";
import { museumsData } from "@data/MuseumsData";
import PaginationComponent from "@components/common/paginationComponent/PaginationComponent";

const MuseumsPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const museumsPerPage = 5;

  const indexOfLastMuseum = currentPage * museumsPerPage;
  const indexOfFirstMuseum = indexOfLastMuseum - museumsPerPage;
  const currentMuseums = museumsData.slice(indexOfFirstMuseum, indexOfLastMuseum);
  const totalPages = Math.ceil(museumsData.length / museumsPerPage);

  return (
    <Container fluid className="pt-3 pb-5">
      <div className="centered-content">
        <Row className="mb-3">
          <Col>
            <div className="text-color fs-1">In collaboration with</div>
          </Col>
        </Row>

        <Row className="g-4">
          {currentMuseums.map((museum, index) => (
            <Col key={index} xs={12}>
              <MuseumCard {...museum} />
            </Col>
          ))}
        </Row>
      </div>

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
};

export default MuseumsPage;
