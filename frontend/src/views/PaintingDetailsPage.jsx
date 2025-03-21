import React from "react";
import { useParams } from "react-router-dom";
import paintings from "../data/paintings";
import styles from "../styles/PaintingDetailsPage.module.css";

const PaintingDetailsPage = () => {
  const { id } = useParams();
  const painting = paintings.find((p) => p.painting_id === parseInt(id));

  if (!painting) {
    return <p>Painting not found.</p>;
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>{painting.title}</h2>
      <img
        src={painting.image_url}
        alt={painting.title}
        className={styles.image}
      />
      <p>
        <strong>Artist:</strong> {painting.artist_id}
      </p>
      <p>
        <strong>Year:</strong> {painting.year}
      </p>
      <p>
        <strong>Medium:</strong> {painting.medium}
      </p>
      <p>
        <strong>Dimensions:</strong> {painting.dimensions}
      </p>
      <p>
        <strong>Description:</strong> {painting.description}
      </p>
      <p>
        <strong>Location:</strong> {painting.location}
      </p>
    </div>
  );
};

export default PaintingDetailsPage;
