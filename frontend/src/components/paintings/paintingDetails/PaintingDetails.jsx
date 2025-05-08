import React, { useState } from "react";
import {
  Container,
  Card,
  Image,
  Button,
  Modal,
  Spinner,
} from "react-bootstrap";
import { BsBookmark, BsBookmarkFill } from "react-icons/bs";
import { ArrowsAngleExpand } from "react-bootstrap-icons";
import { useFavorites } from "@/hooks/useFavorites";
import { BsX } from 'react-icons/bs';
import { Link } from "react-router-dom";
import PlainCard from "@/components/common/plainCard/PlainCard";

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
  const [isExpanded, setIsExpanded] = useState(false);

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

  if (!initialized) {
    return (
      <div className="d-flex justify-content-center my-5">
        <Spinner animation="border" role="status" />
      </div>
    );
  }

  return (
    <Container className="py-4 d-flex flex-column align-items-center">
      <Card
        className="position-relative overflow-hidden border-0 rounded-4 shadow-lg w-100 paiting-card"
      >
        <Card.Img
          src={paintingPic_url}
          className="w-100 h-100 position-absolute top-0 start-0 object-fit-cover opacity-88 z-0"
        />
        <Card.ImgOverlay className="p-3 d-flex flex-column justify-content-between">
          <div className="d-flex justify-content-between align-items-start w-100 position-relative mb-3">
            <div className="col-4"></div>

            <div className="position-absolute top-0 start-50 translate-middle-x">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setIsExpanded(true)}
                className="rounded-pill px-3 py-1 d-flex align-items-center gap-2"
              >
                <ArrowsAngleExpand size={12} />
                Expand
              </Button>
            </div>

            <div className="text-end col-4">
              {userId && userRole !== "admin" && userRole !== "curator" && (
                <div
                  className={`fs-3 ${isMutating ? "favorite-icon--disabled" : "favorite-icon--enabled"}`}
                  onClick={handleBookmarkClick}
                  title={isFavorite(paintingId) ? "Remove from favorites" : "Add to favorites"}
                >
                  {isMutating ? (
                    <Spinner animation="border" size="sm" />
                  ) : isFavorite(paintingId) ? (
                    <BsBookmarkFill className="text-warning" />
                  ) : (
                    <BsBookmark className="text-light" />
                  )}
                </div>
              )}
            </div>
          </div>

          <Card className="bg-dark bg-opacity-50 text-white p-3 rounded-4 border-0">
            <div className="row flex-column-reverse flex-md-row">
              <div className="col-md-9 mt-3 mt-md-0">
                <Card.Subtitle className="fs-4 fw-bold mb-2 mt-2">{painting_title}</Card.Subtitle>
                <Card.Text className="mb-1">Artist: {artist?.artist_name || "Unknown"}</Card.Text>
                <Card.Text className="mb-1">Year: {year || "Unknown"}</Card.Text>
                <Card.Text className="mb-1">Location: {painting_location || "Unknown"}</Card.Text>
                <Card.Text className="mb-1">Style: {style || "Unknown"}</Card.Text>
                <Card.Text className="mt-3">Description: {painting_description || "No description."}</Card.Text>
              </div>

              <div className="col-md-3 d-flex justify-content-center justify-content-md-end align-items-start mb-3 mb-md-0">
                <Link
                  to={`/artist/${artist.artist_id}`}
                  className="text-decoration-none text-dark"
                >
                  <Image
                    src={artist.picture}
                    roundedCircle
                    width={150}
                    height={150}
                    className="ms-md-3"
                  />
                </Link>
              </div>
            </div>
          </Card>
        </Card.ImgOverlay>
      </Card>

      <Modal
        show={isExpanded}
        onHide={() => setIsExpanded(false)}
        fullscreen
        centered
      >
        <Modal.Body className="bg-dark d-flex justify-content-center align-items-center position-relative">
          <Image
            src={paintingPic_url}
            fluid
            className="w-100 expanded-image"
          />
          <Button
            variant="light"
            onClick={() => setIsExpanded(false)}
            className="position-absolute top-0 end-0 m-3 d-flex align-items-center justify-content-center p-2"
          >
            <BsX size={20} />
          </Button>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default PaintingDetails;