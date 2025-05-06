import React, { useState, useEffect } from "react";
import { Container, Row, Col, Image, Card, Button, Spinner } from "react-bootstrap";
import { BsBookmark, BsBookmarkFill } from "react-icons/bs";
import Label from "@/components/common/Label";
import Description from "@/components/common/description/Description";
import { useFavorites } from "@/hooks/useFavorites";

const PaintingDetails = ({
  paintingId,
  paintingPic_url,
  painting_title,
  artist,
  year,
  painting_location,
  painting_description,
  style,
  userId
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const { 
    favorites, 
    addFavorite, 
    removeFavorite, 
    isLoading: isFavoritesLoading,
    isFavorite: isPaintingFavorite, // Use the isFavorite function from useFavorites
    refetch: refetchFavorites // Add refetch capability
  } = useFavorites(userId);
  const [isProcessing, setIsProcessing] = useState(false);

  // Use the isFavorite function from useFavorites for consistent checking
  const isFavorite = isPaintingFavorite(paintingId);

  const handleBookmarkClick = async () => {
    if (isFavoritesLoading || isProcessing) return;
    
    setIsProcessing(true);
    try {
      if (isFavorite) {
        await removeFavorite(paintingId);
      } else {
        await addFavorite(paintingId);
      }
      // Refetch favorites after update to ensure consistency
      await refetchFavorites();
    } catch (error) {
      console.error("Failed to update favorites:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  // Add useEffect to log state changes
  useEffect(() => {
    console.log('Painting ID:', paintingId, 'Is favorite:', isFavorite);
    console.log('Current favorites:', favorites);
  }, [paintingId, isFavorite, favorites]);

  const handleImageClick = () => setIsOpen(true);
  const handleCloseClick = () => setIsOpen(false);

  return (
    <>
      <Container className="my-5">
        <Card className="border p-4 bg-transparent shadow-sm position-relative bg_custom painting_details_card">
          <div
            className="position-absolute top-0 end-0 p-3"
            onClick={handleBookmarkClick}
            style={{
              cursor: "pointer",
              fontSize: "1.8rem",
              color: isFavorite ? "#007bff" : "#6c757d",
              zIndex: 10,
              opacity: isProcessing ? 0.7 : 1
            }}
            title={isFavorite ? "Remove from favorites" : "Add to favorites"}
            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            {isProcessing ? (
              <Spinner animation="border" size="sm" />
            ) : isFavorite ? (
              <BsBookmarkFill className="text-primary" />
            ) : (
              <BsBookmark />
            )}
          </div>

          <Row>
            <Col xs={12} md={4} className="mb-4 mb-md-0 center_picture">
              <Image
                src={paintingPic_url}
                fluid
                className="border picture"
                onClick={handleImageClick}
                alt={painting_title}
              />
            </Col>
            <Col xs={12} md={8}>
              <Label className="painting_details_title">{painting_title}</Label>
              <Card.Text>
                <span className="fw-bold painting_details_artist">Artist:</span>{" "}
                {artist.artist_name}
              </Card.Text>
              <Card.Text>
                <span className="fw-bold painting_details_year">Year:</span>{" "}
                {year}
              </Card.Text>
              <Card.Text>
                <span className="fw-bold painting_details_location">Location:</span>{" "}
                {painting_location}
              </Card.Text>
              <Card.Text>
                <span className="fw-bold painting_details_style">Style:</span>{" "}
                {style}
              </Card.Text>
              <Description className="painting_details_description descCustom">
                <span className="fw-bold">Description:</span> {painting_description}
              </Description>
            </Col>
          </Row>
        </Card>
      </Container>

      {isOpen && (
        <div className="fullscreen-overlay">
          <Image src={paintingPic_url} fluid className="full_picture" />
          <Button
            variant="light"
            onClick={handleCloseClick}
            className="close-button"
          >
            Close
          </Button>
        </div>
      )}
    </>
  );
};

export default PaintingDetails;