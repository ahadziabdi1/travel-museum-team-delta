import React from "react";
import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";

function ArtistCard({ artist }) {
  return (
    <Link to={`/artist/${artist.id}`} className="text-decoration-none text-dark">
      <Card className="artist-card border-0 shadow-sm mb-3">
        <Card.Img
          variant="top"
          src={artist.imageUrl}
          alt={`${artist.name}`}
          className="img-fluid"
        />
        <Card.Body className="px-2 py-2">
          <Card.Title className="h6 mb-1">{artist.name}</Card.Title>
          <Card.Text className="small text-muted mb-0">
            {artist.birthDate} – {artist.deathDate}
          </Card.Text>
          <Card.Text className="small text-muted">
            {artist.nationality}
          </Card.Text>
        </Card.Body>
      </Card>
    </Link>
  );
}

export default ArtistCard;
