import React from "react";
import styles from "../styles/Exhibitions.module.css";
import Carousel from "../components/Carousel";
import { useNavigate } from "react-router-dom";

const Exhibition = ({ images, name, date, description }) => {
  const navigate = useNavigate();

  const handleViewMore = () => {
    navigate(`/views/exhibitions/${encodeURIComponent(name)}`);
  };

  return (
    <div className={styles.exhibitionsContainer}>
      <Carousel images={images} />
      <div className={styles.exhibitionBlock}>
        <div className={styles.exhibitionHeader}>
          <h2>{name}</h2>
          <p className={styles.exhibitionDate}>{date}</p>
        </div>
        <p className={styles.exhibitionDescription}>{description}</p>
        <div className={styles.viewMoreBtn}>
          <button onClick={handleViewMore}>View More</button>
        </div>
      </div>
    </div>
  );
};

export default Exhibition;
