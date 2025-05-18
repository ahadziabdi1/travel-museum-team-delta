import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Image, Card, Spinner } from "react-bootstrap";
import axios from "axios";
import { normalizeUrl } from "@/utils/normalizeUrl";


const GalleryGrid = ({ exhibition }) => {
  const navigate = useNavigate();
  const [paintings, setPaintings] = useState([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const LIMIT = 4;

  const handleImageClick = (painting_id) => {
    navigate(`/paintings/${painting_id}`);
  };

  const fetchPaintings = async (pageNum) => {
    setIsLoading(true);
    try {
      const res = await axios.get(
        `http://localhost:5050/api/exhibitions/${exhibition.exhibition_id}/paintings?page=${pageNum}&limit=${LIMIT}`
      );

      const newPaintings = res.data.paintings;

      if (newPaintings.length === 0) {
        setHasMore(false);
      }

      setPaintings((prev) => {
        const newPaintingsSet = new Set(prev.map(painting => painting.painting_id));
        const uniqueNewPaintings = newPaintings.filter(painting => !newPaintingsSet.has(painting.painting_id));
        return [...prev, ...uniqueNewPaintings];
      });
    } catch (err) {
      console.error("Error loading paintings:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const loadMoreImages = useCallback(() => {
    if (isLoading || !hasMore) return;
    setPage((prev) => prev + 1);
  }, [isLoading, hasMore]);

  useEffect(() => {
    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      if (scrollTop + clientHeight >= scrollHeight - 500) {
        loadMoreImages(); // Load more images when user reaches bottom
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loadMoreImages]);

  useEffect(() => {
    if (hasMore) {
      fetchPaintings(page);
    }
  }, [page, hasMore]);

  return (
    <Container className="border-0 pb-3">
      <Card.Body className="p-3 w-100 gallery-bg rounded-3 shadow-lg">
        <Card.Body className="d-flex align-items-center w-100 dark-text ps-0">
          <Card.Title className="fw-bold fs-4">Paintings</Card.Title>
        </Card.Body>

        <Row className="g-2 g-md-3 justify-content-center px-2">
          {paintings.map((painting) => (
            <Col
              key={painting.painting_id} 
              xs={12}
              md={4}
              lg={3}
              className="painting-col d-flex justify-content-center p-1 p-md-2"
              onClick={() => handleImageClick(painting.painting_id)}
            >
              <Image
                loading="lazy"
                src={normalizeUrl(painting.paintingPic_url)}
                alt={`Painting ${painting.painting_id}`}
                fluid
                rounded
                className="shadow-sm object-fit-cover painting w-100"
              />
            </Col>
          ))}
        </Row>

        {isLoading && (
          <div className="text-center mt-3">
            <Spinner animation="border" variant="secondary" />
          </div>
        )}
      </Card.Body>
    </Container>
  );
};

export default GalleryGrid;
