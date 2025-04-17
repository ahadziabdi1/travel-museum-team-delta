import React from "react";
import Carousel from "@components/common/carouselFade/CarouselFade";
import { useNavigate } from "react-router-dom";
import { Card, Button } from "react-bootstrap";
import PlainCard from "@components/common/plainCard/PlainCard";

const ExhibitionBlock = ({ images, name, date, description, id, onDelete }) => {
  const navigate = useNavigate();

  const handleViewMore = () => {
    navigate(`/exhibitions/${id}`);
  };

  const handleDelete = () => {
    onDelete(id);
  };

  const truncateText = (text, maxLength) => {
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
  };

  return (
    <div className="w-100 d-flex flex-column align-items-center mb-5">
      <div className="w-100 d-flex flex-column align-items-center rounded shadow-lg p-3 gap-3 exhibitionBlock carousel-size">
        <div className="w-100">
          <Carousel className="rounded-3" images={images} />
        </div>

        <PlainCard className="w-100 p-3">
          <Card.Header className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center p-0 fw-bold dark-text bg-transparent border-0 mb-2">
            <Card.Title className="m-0 fs-5">{name}</Card.Title>
            <Card.Subtitle className="m-0 small dark-text">{date}</Card.Subtitle>
          </Card.Header>
          <Card.Text className="text-justify dark-text mb-3">
            {truncateText(description, 140)}
          </Card.Text>
          <div className="d-flex justify-content-end">
            <Button
              className="viewMoreBtn px-3 py-2"
              onClick={handleViewMore}
              variant="custom"
            >
              View More
            </Button>
            <Button
              className="viewMoreBtn px-3 py-2 ml-2"
              onClick={handleDelete}
              variant="danger"
            >
              Delete
            </Button>
          </div>
        </PlainCard>
      </div>
    </div>
  );
};

export default ExhibitionBlock;
