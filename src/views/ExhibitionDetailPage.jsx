import React from "react";
import { useParams } from "react-router-dom";
import exhibitions from "../data/Exhibition";
import Carousel from "../components/Carousel";
import styles from "../styles/Exhibitions.module.css";

const ExhibitionDetailsPage = () => {
  const { id } = useParams();
  console.log("ID from URL: ", id);

  const exhibition = exhibitions.find((ex) => ex.id === id);
  console.log("Found exhibition: ", exhibition);

  if (!exhibition) {
    return <p>Exhibition not found.</p>;
  }

  return (
    <div>
      <h1>{exhibition.name}</h1>
      <p><strong>Date:</strong> {exhibition.date}</p>
      <Carousel images={exhibition.images} />
      <p>{exhibition.description}</p>
    </div>
  );
};

export default ExhibitionDetailsPage;
