import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Carousel, Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Card } from 'react-bootstrap';
import { normalizeUrl } from '@/utils/normalizeUrl';

const CustomCarousel = ({
  images,
  linkTo = '',
  fullWidth = false,
  interval = 4000,
  className = "",
  exhibitionName = "",
  startDate = "",
  endDate = "",
  showOverlay = false
}) => {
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
                  <div className={`ratio ${fullWidth ? 'ratio-21x9' : 'ratio-16x9'} position-relative`}>
                    {linkTo ? (
                      <Link to={linkTo} className="d-block w-100 h-100">
                        <img
                          src={normalizeUrl(src)}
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
                    {showOverlay && (
                      <Card className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column align-items-center justify-content-center bg-dark bg-opacity-50 border-0">
                        <Card.Body className="text-center text-white d-flex flex-column justify-content-center align-items-center h-100">
                          <Card.Title className="fw-bold mb-3 fs-2 fs-md-1 text-center">
                            {exhibitionName}
                          </Card.Title>
                          <Card.Text className="fs-6 fs-md-5">
                            {`${startDate.slice(0, 10).replace(/-/g, '/')} - ${endDate.slice(0, 10).replace(/-/g, '/')}`}
                          </Card.Text>
                        </Card.Body>
                      </Card>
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