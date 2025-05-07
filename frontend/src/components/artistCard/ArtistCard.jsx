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

  return (
    <Card className="border-0 mb-4 bg-transparent rounded overflow-hidden" onClick={handleClick}>
      <div className="artist-image-wrapper position-relative w-100">
        <Card.Img
          variant="top"
          src={artist.artistPic_url}
          alt={`${artist.artist_name}`}
          className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
        />
      </div>
      <Card.Body className="px-1 pt-2">
        <Card.Title className="fs-5 mb-1 dark-text fw-bold">
          {artist.artist_name}
        </Card.Title>
        <Card.Text className="small dark-text mb-0 fs-6">
          {artist.birth_year} – {artist.death_year}
        </Card.Text>
        <Card.Text className="small dark-text fs-6">{artist.nationality}</Card.Text>
      </Card.Body>
    </Card>
  );
}

export default ArtistCard;
