import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import MuseumCard from "@components/museumSection/museumCard";
import { museumsData } from "@data/MuseumsData";

const MuseumsPage = () => {
  return (
    <>
      <Container fluid className="pt-3">
        <Row className="m-2">
          <Col>
            <div className="text-color fs-1 mb-3">In collaboration with</div>
          </Col>
        </Row>
        <Row className="g-4 px-3">
          {museumsData.map((museum, index) => (
            <Col key={index} xs={12} md={12} lg={12}>
              <MuseumCard {...museum} />
            </Col>
          ))}
        </Row>
      </Container>
    </>

  );
};

export default MuseumsPage;
