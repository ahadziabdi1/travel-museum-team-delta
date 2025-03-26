import React from "react";
import Carousel from "./CarouselFade";
import { Container, Card } from "react-bootstrap";

const ExhibitionBlock = ({ exhibition }) => {
  return (
    <Container className="d-flex justify-content-center">
      <Card.Body className="p-3 w-100 exhibitionBlock">
        <Card.Body className="d-flex justify-content-between align-items-center w-100 fw-bold text-color">
          <Card.Title>{exhibition.name}</Card.Title>
          <Card.Subtitle>{exhibition.date}</Card.Subtitle>
        </Card.Body>
        <Carousel images={exhibition.images.slice(0, 3)} />
        <Card.Text className="mt-2 text-justify text-color">
          {exhibition.description}
        </Card.Text>
      </Card.Body>
    </Container>
  );
};

export default ExhibitionBlock;
