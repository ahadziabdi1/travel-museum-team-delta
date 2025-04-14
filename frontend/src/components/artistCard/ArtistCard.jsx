import React from "react";
import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";

function ArtistCard({ artist }) {
  return (
    <Link
      to={`/artist/${artist.artist_id}`}
      className="text-decoration-none text-dark"
    >
      <Card className="artist-card border-0 mb-4 bg-transparent rounded overflow-hidden">
        <div className="artist-image-wrapper position-relative w-100">
          <Card.Img
            variant="top"
            src={artist.imageUrl}
            alt={`${artist.name}`}
            className="zoom-on-hover position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
          />
        </div>
        <Card.Body className="px-1 pt-2">
          <Card.Title className="fs-6 mb-1 dark-text fw-bold">{artist.name}</Card.Title>
          <Card.Text className="small dark-text mb-0">
            {artist.birthDate} – {artist.deathDate}
          </Card.Text>
          <Card.Text className="small dark-text">
            {artist.nationality}
          </Card.Text>
        </Card.Body>
      </Card>
    </Link>
  );
}

export default ArtistCard;
