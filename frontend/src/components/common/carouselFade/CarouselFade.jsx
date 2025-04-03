import React, { useEffect, useState, useCallback } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Carousel, Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

const CustomCarousel = ({ images, linkTo = "" }) => {
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  const nextSlide = useCallback(() => {
    setIndex((prevIndex) => (prevIndex + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <Container className="py-3 px-0">
      <Row className="justify-content-center">
        <Col>
          <Carousel
            activeIndex={index}
            onSelect={handleSelect}
            fade
            interval={null}
          >
            {images.map((src, idx) => (
              <Carousel.Item key={idx}>
                {linkTo ? (
                  <Link to={linkTo}>
                    <img
                      src={src}
                      className="w-100 object-fit-cover carousel-image rounded shadow-lg"
                      alt={`Slide ${idx + 1}`}
                    />
                  </Link>
                ) : (
                  <img
                    src={src}
                    className="w-100 object-fit-cover carousel-image rounded shadow-lg"
                    alt={`Slide ${idx + 1}`}
                  />
                )}
              </Carousel.Item>
            ))}
          </Carousel>
        </Col>
      </Row>
    </Container>
  );
};

export default CustomCarousel;
