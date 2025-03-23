import React from "react";
import { Card } from "react-bootstrap";
import styles from "../styles/MuseumCard.module.css";

const MuseumCard = ({ name, location, website, contact, description }) => {
  return (
    <Card className={`${styles.museumCard} h-100`}>
      <Card.Body className="d-flex flex-column justify-content-between">
        <div>
          <Card.Title className="fw-bold fs-5 mb-1">{name}</Card.Title>
          <Card.Subtitle className="text-muted mb-2" style={{ fontSize: "0.9rem" }}>
            {location}
          </Card.Subtitle>
          <Card.Text className="fs-6 mb-3" style={{ fontSize: "1rem" }}>
            {description}
          </Card.Text>
        </div>
        <div className="d-flex justify-content-between align-items-center">
          <a
            href={website}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.cardLink}
          >
            Website
          </a>
          <span className={styles.cardContact}>{contact}</span>
        </div>
      </Card.Body>
    </Card>
  );
};

export default MuseumCard;
