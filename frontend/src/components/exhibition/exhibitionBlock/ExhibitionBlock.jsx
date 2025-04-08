import React from "react";
import Carousel from "../../common/carouselFade/CarouselFade";
import { useNavigate } from "react-router-dom";
import { Container, Card, Button } from "react-bootstrap";
import PlainCard from "../../common/PlainCard";

const ExhibitionBlock = ({ images, name, date, description, id }) => {
  const navigate = useNavigate();

  const handleViewMore = () => {
    navigate(`/exhibitions/${id}`);
  };

  const truncateText = (text, maxLength) => {
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
  };

  return (
    <Container
      fluid
      className="d-flex flex-column justify-content-center align-items-center mb-5 exhibitionBlock rounded shadow-lg"
    >
      <Carousel images={images} />
      <PlainCard className="p-3 w-100">
        <Card.Header className="d-flex justify-content-between align-items-center p-0 fw-bold text-color bg-transparent border-0">
          <Card.Title className="m-0">{name}</Card.Title>
          <Card.Subtitle className="m-0 small">{date}</Card.Subtitle>
        </Card.Header>
        <Card.Text className="w-100 mt-2 text-justify text-color">
          {truncateText(description, 160)}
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
      </PlainCard>
    </Container>
  );
};

export default ExhibitionBlock;
