import React from "react";
import CustomCarousel from "../../common/carouselFade/CarouselFade";
import { Container, Card } from "react-bootstrap";
import PlainCard from "../../common/PlainCard";

const ExhibitionBlock = ({ exhibition }) => {
  return (
    <Container className="d-flex justify-content-center">
      <PlainCard className="p-3 w-100 exhibitionBlock rounded-0">
        <Card.Header className="d-flex justify-content-between align-items-center text-color border-0 exhibitionBlock ">
          <Card.Title >{exhibition.name}</Card.Title>
          <Card.Subtitle className="small">{`${exhibition.start_date} - ${exhibition.end_date}`}</Card.Subtitle>
        </Card.Header>
        <CustomCarousel images={exhibition.images} />
        <Card.Text className="mt-2 text-justify text-color">
          {exhibition.description}
        </Card.Text>
      </PlainCard>
    </Container>
  );
};

export default ExhibitionBlock;
