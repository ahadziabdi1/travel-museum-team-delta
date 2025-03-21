import React from "react";
import Card from "react-bootstrap/Card";

function ArtistCard({ artist }) {
  return (
    <Card className="h-100 d-flex flex-column card-body rounded shadow-lg">
      <Card.Img
        variant="top"
        src={artist.imageUrl}
        alt={`${artist.name} Image`}
        className="m-0 p-0 h-50"
      />
      <Card.Body className="d-flex flex-column px-2 text-color">
        <Card.Title className="fw-bold">{artist.name}</Card.Title>
        <Card.Subtitle className="mb-1">
          {artist.birthDate} - {artist.deathDate}
        </Card.Subtitle>
        <Card.Text>{artist.nationality}</Card.Text>
        <div className="bio-scroll flex-grow-1 mt-2">
          <Card.Text className="mb-0">{artist.biography}</Card.Text>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ArtistCard;
