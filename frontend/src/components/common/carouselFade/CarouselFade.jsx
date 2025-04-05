import React, { useEffect, useState, useRef, useCallback } from "react";
import { Carousel, Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

const CustomCarousel = ({ images, linkTo = "", fullWidth = false }) => {
  const [index, setIndex] = useState(0);
  const intervalRef = useRef(null); // Store interval in a ref

  const filteredImages = fullWidth ? images.slice(0, 3) : images.slice(0, 10);

  const startInterval = useCallback(() => {
    intervalRef.current = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % filteredImages.length);
    }, 4000);
  }, [filteredImages.length]);
  
  useEffect(() => {
    startInterval(); 
  
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current); 
      }
    };
  }, [startInterval]); // Now it's safe to include in dependencies
  
  useEffect(() => {
    if (index === 0) {
      clearInterval(intervalRef.current);
      startInterval();
    }
  }, [index, startInterval]);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  return (
    <Container fluid={fullWidth} className={fullWidth ? "p-0" : "py-3 px-0"}>
      <Row className="justify-content-center">
        <Col className={fullWidth ? "p-0" : ""}>
          <Carousel
            activeIndex={index}
            onSelect={handleSelect}
            interval={null}
            controls={filteredImages.length > 1}
            indicators={filteredImages.length > 1}
          >
            {filteredImages.map((src, idx) => (
              <Carousel.Item key={`${src}-${idx}`}>
                {linkTo ? (
                  <Link to={linkTo}>
                    <img
                      src={src}
                      className="w-100 object-fit-cover carousel-image"
                      alt={`Slide ${idx + 1}`}
                    />
                  </Link>
                ) : (
                  <img
                    src={src}
                    className="w-100 object-fit-cover carousel-image"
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