import React from "react";
import styles from "../styles/MuseumCard.module.css";

const MuseumCard = ({ name, location, website, contact, description }) => {
  return (
    <div className={styles.museumCard}>
      <div className={styles.cardBody}>
        <h5 className={styles.cardTitle}>{name}</h5>
        <h6 className={styles.cardSubtitle}>{location}</h6>
        <p className={styles.cardText}>{description}</p>
        <a
          href={website}
          className={styles.cardLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          Website
        </a>
        <span className={styles.cardContact}>{contact}</span>
      </div>
    </div>
  );
};

export default MuseumCard;
