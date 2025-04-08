import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Carousel, Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const CustomCarousel = ({ images, linkTo = '', fullWidth = false, interval = 4000, className = "" }) => {
  const [index, setIndex] = useState(0);
  const intervalRef = useRef(null);

  const filteredImages = fullWidth ? images.slice(0, 3) : images.slice(0, 5);

  const startInterval = useCallback(() => {
    if (filteredImages.length <= 1) return;

    intervalRef.current = setInterval(() => {
      setIndex(prevIndex => (prevIndex + 1) % filteredImages.length);
    }, interval);
  }, [filteredImages.length, interval]);

  useEffect(() => {
    startInterval();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [startInterval]);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  return (
    <Container fluid={fullWidth} className={fullWidth ? "p-0" : "py-3"}>
      <Row className="justify-content-center g-0">
        <Col xs={12} className={fullWidth ? "p-0" : ""}>
          <div className={`carousel-root ${fullWidth ? 'full-width-carousel' : ''}`}>
            <Carousel
              activeIndex={index}
              onSelect={handleSelect}
              interval={null}
              controls={filteredImages.length > 1}
              indicators={filteredImages.length > 1}
            >
              {filteredImages.map((src, idx) => (
                <Carousel.Item key={`${src}-${idx}`}>
                  <div className={`ratio ${fullWidth ? 'ratio-21x9' : 'ratio-16x9'}`}>
                    {linkTo ? (
                      <Link to={linkTo} className="d-block w-100 h-100">
                        <img
                          src={src}
                          className={`img-fluid w-100 h-100 object-fit-cover ${className}`}
                          alt={`Slide ${idx + 1}`}
                          loading="lazy"
                        />
                      </Link>
                    ) : (
                      <img
                        src={src}
                        className={`img-fluid w-100 h-100 object-fit-cover ${className}`}
                        alt={`Slide ${idx + 1}`}
                        loading="lazy"
                      />
                    )}
                  </div>
                </Carousel.Item>
              ))}
            </Carousel>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default CustomCarousel;