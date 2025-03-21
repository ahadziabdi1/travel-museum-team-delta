import React from "react";
import Carousel from "./Carousel";
import styles from "../styles/ExhibitionDetailsPage.module.css";

const ExhibitionBlock = ({ exhibition }) => {
  return (
    <div className={styles.exhibitionBlock}>
      <div className={styles.exhibitionHeader}>
        <h1>{exhibition.name}</h1>
        <p className={styles.exhibitionDate}>{exhibition.date}</p>
      </div>
      <Carousel images={exhibition.images.slice(0, 3)} />
      <p className={styles.exhibitionDescription}>{exhibition.description}</p>
    </div>
  );
};

export default ExhibitionBlock;
