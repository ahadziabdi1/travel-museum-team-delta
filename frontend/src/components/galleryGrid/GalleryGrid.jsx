import React, { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import paintings from "../../data/Paintings";
import { Container, Row, Col, Image, Card } from "react-bootstrap";

const GalleryGrid = ({ exhibition }) => {
  const navigate = useNavigate();
  const [visibleCount, setVisibleCount] = useState(4);
  const [isLoading, setIsLoading] = useState(false);
  const lastScrollTime = useRef(0);

  const throttle = (func, limit) => {
    return function () {
      const now = Date.now();
      if (now - lastScrollTime.current >= limit) {
        func.apply(this, arguments);
        lastScrollTime.current = now;
      }
    };
  };

  const handleImageClick = (imageUrl) => {
    const painting = paintings.find((p) => p.image_url === imageUrl);
    painting
      ? navigate(`/painting/${painting.painting_id}`)
      : alert("No details found for this painting.");
  };

  const loadMoreImages = useCallback(() => {
    if (isLoading || visibleCount >= exhibition.images.length) return;

    setIsLoading(true);
    console.log("Loading more images...");

    // Added 1.5 second delay to make loading visible
    setTimeout(() => {
      setVisibleCount(prev => Math.min(prev + 4, exhibition.images.length));
      setIsLoading(false);
      console.log(`Now showing ${Math.min(visibleCount + 4, exhibition.images.length)} images`);
    }, 1500);

  }, [visibleCount, exhibition.images.length, isLoading]);

  const checkScrollPosition = useCallback(() => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight;
    const clientHeight = document.documentElement.clientHeight;

    console.log(`Scroll position: ${scrollTop + clientHeight}/${scrollHeight}`); // Debug log

    if (scrollTop + clientHeight >= scrollHeight - 500) {
      loadMoreImages();
    }
  }, [loadMoreImages]);

  const handleScroll = useCallback(throttle(checkScrollPosition, 500), [checkScrollPosition]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);


  useEffect(() => {
    const timer = setTimeout(() => {
      const { clientHeight, scrollHeight } = document.documentElement;
      if (clientHeight >= scrollHeight - 100 && visibleCount < exhibition.images.length) {
        loadMoreImages();
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Container className="border-0 pb-3">
      <Card.Body className="p-3 w-100 gallery-bg rounded-3 shadow-lg">
        <Card.Body className="d-flex align-items-center w-100 dark-text ps-0">
          <Card.Title className="fw-bold fs-4">Paintings</Card.Title>
        </Card.Body>

        <Row className="g-2 g-md-3 justify-content-center px-2">
          {exhibition.images.slice(0, visibleCount).map((image, index) => (
            <Col
              key={index}
              xs={12} md={4} lg={3}
              className="painting-col d-flex justify-content-center p-1 p-md-2"
              onClick={() => handleImageClick(image)}
            >
              <Image
                loading="lazy"
                src={image}
                alt={`Painting ${index + 1}`}
                fluid
                rounded
                className="shadow-sm object-fit-cover painting w-100"
              />
            </Col>
          ))}
        </Row>
        {/* {isLoading && (
          <div className="text-center py-2" style={{
            fontSize: '1.2rem',
            color: '#666',
            animation: 'pulse 1.5s infinite'
          }}>
            Loading more paintings...
          </div>
        )} */}
      </Card.Body>
    </Container>
  );
};

export default GalleryGrid;