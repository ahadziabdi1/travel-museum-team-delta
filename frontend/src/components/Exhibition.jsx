import React from "react";
import Carousel from "../components/Carousel";
import { useNavigate } from "react-router-dom";
import { Container, Card, Button } from "react-bootstrap";

const Exhibition = ({ images, name, date, description, id }) => {
  const navigate = useNavigate();

  const handleViewMore = () => {
    navigate(`/views/exhibitions/${id}`);
  };

  const truncateText = (text, maxLength) => {
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
  };

  return (
    <Container
      fluid
      className="d-flex flex-column justify-content-center align-items-center"
    >
      <Carousel images={images.slice(0, 3)} />
      <Card.Body className="p-3 rounded shadow-lg w-100 exhibitionBlock">
        <Card.Body className="d-flex justify-content-between align-items-center w-100 fw-bold text-color">
          <Card.Title className="text-color">{name}</Card.Title>
          <Card.Subtitle className="text-color">{date}</Card.Subtitle>
        </Card.Body>
        <Card.Text className="mt-2 text-justify text-color">
          {truncateText(description, 180)}
        </Card.Text>
        <div className="ml-auto d-flex justify-content-end">
          <Button
            className="viewMoreBtn"
            onClick={handleViewMore}
            variant="custom"
          >
            View More
          </Button>
        </div>
      </Card.Body>
    </Container>
  );
};

export default Exhibition;
