import React, { useState } from "react";
import { Container, Row, Col, Image, Card, Button } from "react-bootstrap";
import Label from "@/components/common/Label";
import IconImageClick from "@/components/common/IconImage/IconImageClick";
import Description from "../../common/description/Description";
import { useFavorites } from "@/hooks/useFavorites";

const PaintingDetails = ({ paintingId, paintingPic_url, painting_title, artist, year, painting_location, painting_description, style }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { addFavorite } = useFavorites();

  const handleBookmarkClick = () => {
    addFavorite(paintingId);
  };

  const handleImageClick = () => {
    setIsOpen(true);
  };

  const handleCloseClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      <Container className="my-5">
        <Card className="border p-4 bg-transparent shadow-sm position-relative bg_custom painting_details_card">
          <IconImageClick iconClass="bookmark" onClick={handleBookmarkClick} />
          <Row>
            <Col xs={12} md={4} className="mb-4 mb-md-0 center_picture">
              <Image
                src={paintingPic_url}
                fluid
                className="border picture"
                onClick={handleImageClick}
              />
            </Col>
            <Col xs={12} md={8}>
              <Label className="painting_details_title">{painting_title}</Label>
              <Card.Text>
                <span className="fw-bold painting_details_artist">Artist:</span> {artist.artist_name}
              </Card.Text>
              <Card.Text>
                <span className="fw-bold painting_details_year">Year:</span> {year}
              </Card.Text>
              <Card.Text>
                <span className="fw-bold painting_details_location">Location:</span> {painting_location}
              </Card.Text>
              <Card.Text>
                <span className="fw-bold painting_details_location">Style:</span> {style}
              </Card.Text>
              <Description className="painting_details_location descCustom">
                <span className="fw-bold painting_details_location">Description:</span> {painting_description}
              </Description>

            </Col>
          </Row>
        </Card>
      </Container>

      {isOpen && (
        <div className="fullscreen-overlay">
          <Image src={paintingPic_url} fluid className="full_picture" />
          <Button variant="light" onClick={handleCloseClick} className="close-button">
            Close
          </Button>
        </div>
      )}
    </>
  );
};

export default PaintingDetails;
