import React from "react";
import Carousel from "../components/CarouselFade";
import { useNavigate } from "react-router-dom";
import { Container, Card, Button } from "react-bootstrap";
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
    <Container
      fluid
      className="d-flex flex-column justify-content-center align-items-center"
    >
      <Carousel images={images.slice(0, 3)} />
      <Card className="p-3 rounded shadow-lg w-75 exhibitionBlock">
        <Card.Header className="d-flex justify-content-between align-items-center p-0 fw-bold text-color bg-transparent border-0">
          <Card.Title className="m-0">{name}</Card.Title>
          <Card.Subtitle className="m-0">{date}</Card.Subtitle>
        </Card.Header>
        <Card.Text className="mt-2 text-justify text-color">
          {truncateText(description, 120)}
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
      </Card>
    </Container>
  );
};

export default Exhibition;
