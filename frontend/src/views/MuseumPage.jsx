// pages/MuseumsPage.jsx
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import MuseumCard from "@/components/MuseumCard";
import { museumsData } from "../data/MuseumsData";

const MuseumsPage = () => {
  return (
    <Container className="my-5">
      <h2 className="text-center mb-4 fw-bold">In collaboration with</h2>
      <Row className="g-4 justify-content-center">
        {museumsData.map((museum, index) => (
          <Col key={index} xs={12} sm={6} md={4} lg={4} xl={4}>
            <MuseumCard {...museum} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default MuseumsPage;
