import React from "react";
import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";

export default function ArtistCard({ artist }) {
  return (
    <Link
      to={`/artists/${artist.artist_id}`}
      className="text-decoration-none text-dark"
    >
      <Card className="artist-card border-0 mb-4 bg-transparent rounded overflow-hidden">
        <div className="artist-image-wrapper position-relative w-100">
          <Card.Img
            variant="top"
            src={artist.artistPic_url || "/placeholder.png"} 
            alt={artist.artist_name}
            className="zoom-on-hover position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
          />
        </div>
        <Card.Body className="px-1 pt-2">
          <Card.Title className="fs-5 mb-1 dark-text fw-bold">
            {artist.artist_name}
          </Card.Title>
          <Card.Text className="small dark-text mb-0 fs-6">
            {artist.birth_year} – {artist.death_year}
          </Card.Text>
          <Card.Text className="small dark-text fs-6">
            {artist.nationality}
          </Card.Text>
        </Card.Body>
      </Card>
    </Link>
    
  );
  
}
