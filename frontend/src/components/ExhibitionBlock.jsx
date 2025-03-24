import React from "react";
import Carousel from "./Carousel";
import { Container } from "react-bootstrap";

const ExhibitionBlock = ({ exhibition }) => {
  return (
    <Container className="d-flex justify-content-center">
      <div className="w-100 d-flex flex-column justify-content-start mx-auto styleContainer">
        <div className="d-flex justify-content-between align-items-center w-100 fw-bold titleHeader">
          <h1>{exhibition.name}</h1>
          <p className="exhibitionDate">{exhibition.date}</p>
        </div>
        <Carousel images={exhibition.images.slice(0, 3)} />
        <p className="exhibitionDescription">{exhibition.description}</p>
      </div>
    </Container>
  );
};

export default ExhibitionBlock;
