import React from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { artistData } from "../data/ArtistsData";  // Import the dummy data

function ArtistCard() {
  return (
    <Card style={{ width: '18rem' }}>
      {/* Artist Image */}
      <Card.Img 
        variant="top" 
        src={artistData.imageUrl}  // Use the image URL from the dummy data
        alt={`${artistData.name} Image`} 
      />
      <Card.Body>
        {/* Artist Name */}
        <Card.Title>{artistData.name}</Card.Title>
        
        {/* Birth and Death Dates */}
        <Card.Subtitle className="mb-2 text-muted">
          Born: {artistData.birthDate} - Died: {artistData.deathDate}
        </Card.Subtitle>
        
        {/* Nationality */}
        <Card.Text>
          Nationality: {artistData.nationality}
        </Card.Text>

        {/* Biography */}
        <Card.Text>
          Biography: {artistData.biography}
        </Card.Text>

        {/* Button for more details */}
        <Button variant="primary">Read more</Button>
      </Card.Body>
    </Card>
  );
}

export default ArtistCard;
