import React, { useState } from "react";
import { Container, Row, Col, Image, Card, Button, Spinner } from "react-bootstrap";
import { BsBookmark, BsBookmarkFill } from "react-icons/bs";
import Label from "@/components/common/label/Label";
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
  userId,
  userRole
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const {
    isFavorite,
    addFavorite,
    removeFavorite,
    isMutating,
    initialized
  } = useFavorites(userId);

  const handleBookmarkClick = async () => {
    if (!userId) return;

    if (isMutating || !initialized) return;

    try {
      if (isFavorite(paintingId)) {
        await removeFavorite(paintingId);
      } else {
        await addFavorite(paintingId);
      }
    } catch (error) {
      console.error("Failed to update favorites:", error);
    }
  };

  const handleImageClick = () => setIsOpen(true);
  const handleCloseClick = () => setIsOpen(false);

  if (!initialized) {
    return (
      <div className="d-flex justify-content-center my-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    );
  }

  return (
    <>
      <Container className="my-5">
        <Card className="border p-4 bg-transparent shadow-sm position-relative bg_custom painting_details_card">
          {userId && userRole !== "admin" && userRole !== "curator" && (
            <div
              className="position-absolute top-0 end-0 p-3"
              onClick={handleBookmarkClick}
              style={{
                cursor: isMutating ? "not-allowed" : "pointer",
                fontSize: "1.8rem",
                color: isFavorite(paintingId) ? "#FFD700" : "#6c757d",
                zIndex: 10,
                opacity: isMutating ? 0.7 : 1
              }}
              title={isFavorite(paintingId) ? "Remove from favorites" : "Add to favorites"}
            >
              {isMutating ? (
                <Spinner animation="border" size="sm" />
              ) : isFavorite(paintingId) ? (
                <BsBookmarkFill className="text-warning" />
              ) : (
                <BsBookmark />
              )}
            </div>
          )}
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
                {artist?.artist_name || "Unknown"}
              </Card.Text>
              <Card.Text>
                <span className="fw-bold painting_details_year">Year:</span>{" "}
                {year || "Unknown"}
              </Card.Text>
              <Card.Text>
                <span className="fw-bold painting_details_location">Location:</span>{" "}
                {painting_location || "Unknown"}
              </Card.Text>
              <Card.Text>
                <span className="fw-bold painting_details_style">Style:</span>{" "}
                {style || "Unknown"}
              </Card.Text>
              <Description className="painting_details_description descCustom">
                <span className="fw-bold">Description:</span> {painting_description || "No description."}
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