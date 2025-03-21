import React from "react";
import Card from "react-bootstrap/Card";

function ArtistCard({ artist }) {
  return (
    <Card className="card-body">
      <Card.Img
        variant="top"
        src={artist.imageUrl}
        alt={`${artist.name} Image`}
        className="m-0 p-0"
      />
      <Card.Body className="px-2 pr-2 text-color">
        <Card.Title className="fw-bold">{artist.name}</Card.Title>
        <Card.Subtitle>
          {artist.birthDate} - {artist.deathDate}
        </Card.Subtitle>
        <Card.Text>{artist.nationality}</Card.Text>
        <Card.Text className="text-left">{artist.biography}</Card.Text>
      </Card.Body>
    </Card>
  );
}

export default ArtistCard;
