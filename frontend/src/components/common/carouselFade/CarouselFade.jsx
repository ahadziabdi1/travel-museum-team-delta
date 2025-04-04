import React, { useEffect, useState, useCallback } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Carousel, Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

const CustomCarousel = ({ images, linkTo = "", fullWidth = false }) => {
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  const filteredImages = fullWidth ? images.slice(0, 3) : images.slice(0, 10);

  const handleNextSlide = useCallback(() => {
    setIndex((prevIndex) => (prevIndex + 1) % filteredImages.length);
  }, [filteredImages.length]);

  useEffect(() => {
    const interval = setInterval(handleNextSlide, 4000);
    return () => clearInterval(interval);
  }, [handleNextSlide]);

  return (
    <Container fluid={fullWidth} className={fullWidth ? "p-0" : "py-3 px-0"}>
      <Row className="justify-content-center">
        <Col className={fullWidth ? "p-0" : ""}>
          <Carousel activeIndex={index} onSelect={handleSelect} fade interval={null}  className={fullWidth ? "full-height" : ""}>
            {filteredImages.map((src, idx) => (
              <Carousel.Item key={idx}>
                {linkTo ? (
                  <Link to={linkTo}>
                    <img
                      src={src}
                      className={`w-100 object-fit-cover carousel-image ${fullWidth ? "full-height" : ""}`}
                      alt={`Slide ${idx + 1}`}
                    />
                  </Link>
                ) : (
                  <img
                    src={src}
                    className={`w-100 object-fit-cover carousel-image ${fullWidth ? "full-height" : ""}`}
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
