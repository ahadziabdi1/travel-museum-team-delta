// src/components/artistCard/ArtistCard.jsx
import React from "react";
import Card from "react-bootstrap/Card";
import { useNavigate } from "react-router-dom";

function ArtistCard({ artist, currentPage }) {

  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/artists/${artist.artist_id}`, {
      state: { from: `/artists?page=${currentPage}` },
    });
  };

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5050";

// exactly the museum‐style helper
function isAbsoluteUrl(url) {
  return /^[a-z][a-z0-9+.-]*:\/\//i.test(url);
}

export default function ArtistCard({ artist }) {
  // normalize here
  let imgSrc = "/placeholder.png";
  if (artist.artistPic_url) {
    imgSrc = isAbsoluteUrl(artist.artistPic_url)
      ? artist.artistPic_url
      : `${API_BASE}${artist.artistPic_url}`;
  }

  return (
    <Link
      to={`/artists/${artist.artist_id}`}
      className="text-decoration-none text-dark"
    >
      <Card className="artist-card border-0 mb-4 bg-transparent rounded overflow-hidden">
        <div className="artist-image-wrapper position-relative w-100">
          <Card.Img
            variant="top"
            src={imgSrc}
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
