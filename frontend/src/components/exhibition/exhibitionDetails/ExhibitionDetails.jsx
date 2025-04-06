import React from "react";
import Carousel from "../../common/CarouselFade";
import { Container, Card } from "react-bootstrap";

const ExhibitionBlock = ({ exhibition }) => {
  return (
    <Container className="d-flex justify-content-center">
      <Card.Body className="p-3 w-100 exhibitionBlock">
        <Card.Header className="d-flex justify-content-between align-items-center p-0 fw-bold text-color bg-transparent border-0">
          <Card.Title className="m-0">{exhibition.name}</Card.Title>
          <Card.Subtitle className="m-0">{exhibition.date}</Card.Subtitle>
        </Card.Header>
        <Carousel images={exhibition.images.slice(0, 3)} />
        <Card.Text className="mt-2 text-justify text-color">
          {exhibition.description}
        </Card.Text>
      </Card.Body>
    </Container>
  );
};

export default ExhibitionBlock;
