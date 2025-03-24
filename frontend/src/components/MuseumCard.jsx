import React from "react";
import { Card } from "react-bootstrap";

const MuseumCard = ({ name, location, website, contact, description }) => {
  return (
    <Card className="museumCard h-100 p-4 border rounded-4">
      <Card.Body className="d-flex flex-column justify-content-between">
        <div>
          <Card.Title className="fw-bold fs-5 mb-1">{name}</Card.Title>
          <Card.Subtitle className="text-muted mb-2 small">
            {location}
          </Card.Subtitle>
          <Card.Text className="mb-3">
            {description}
          </Card.Text>
        </div>
        <div className="d-flex justify-content-between align-items-center">
          <a
            href={website}
            target="_blank"
            rel="noopener noreferrer"
            className="cardLink"
          >
            Website
          </a>
          <span className="cardContact">{contact}</span>
        </div>
      </Card.Body>
    </Card>
  );
};

export default MuseumCard;
