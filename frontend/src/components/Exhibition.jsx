import React from "react";
import Carousel from "../components/Carousel";
import { useNavigate } from "react-router-dom";

const Exhibition = ({ images, name, date, description, id }) => {
  const navigate = useNavigate();

  const handleViewMore = () => {
    navigate(`/views/exhibitions/${id}`);
  };

  const truncateText = (text, maxLength) => {
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
  };

  return (
    <div className="container-fluid px-4 d-flex flex-column justify-content-center align-items-center">
      <Carousel images={images.slice(0, 3)} />
      <div className="p-3 rounded shadow-lg w-100 exhibitionBlock">
        <div className="d-flex justify-content-between align-items-center w-100 fw-bold titleHeader">
          <h2>{name}</h2>
          <h6 className="exhibitionDate">{date}</h6>
        </div>
        <p className="mt-2 text-justify exhibitionDescription">
          {truncateText(description, 100)}
        </p>
        <div className="d-flex justify-content-end mt-3">
          <button className="btn viewMoreBtn" onClick={handleViewMore}>
            View More
          </button>
        </div>
      </div>
    </div>
  );
};

export default Exhibition;
