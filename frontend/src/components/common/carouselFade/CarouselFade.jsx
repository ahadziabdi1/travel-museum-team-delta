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

  // Show only 3 images on the landing page, otherwise show 10
  const filteredImages = fullWidth ? images.slice(0, 3) : images.slice(0, 10);

  return (
    <Container fluid={fullWidth} className={fullWidth ? "p-0" : "py-3 px-0"}>
      <Row className="justify-content-center">
        <Col className={fullWidth ? "p-0" : ""}>
<<<<<<< HEAD:frontend/src/components/common/carouselFade/CarouselFade.jsx
          <Carousel activeIndex={index} onSelect={handleSelect} fade interval={null}>
=======
          <Carousel activeIndex={index} onSelect={handleSelect} fade interval={null}  className={fullWidth ? "full-height" : ""}>
>>>>>>> db8bc5c8f1048d37238fac80bf3df59b91276fd6:frontend/src/components/common/carouselFade/CarouselFade.jsx
            {filteredImages.map((src, idx) => (
              <Carousel.Item key={idx}>
                {linkTo ? (
                  <Link to={linkTo}>
                    <img
                      src={src}
<<<<<<< HEAD:frontend/src/components/common/carouselFade/CarouselFade.jsx
                      className="w-100 object-fit-cover carousel-image"
=======
                      className={`w-100 object-fit-cover carousel-image ${fullWidth ? "full-height" : ""}`}
>>>>>>> db8bc5c8f1048d37238fac80bf3df59b91276fd6:frontend/src/components/common/carouselFade/CarouselFade.jsx
                      alt={`Slide ${idx + 1}`}
                    />
                  </Link>
                ) : (
                  <img
                    src={src}
<<<<<<< HEAD:frontend/src/components/common/carouselFade/CarouselFade.jsx
                    className="w-100 object-fit-cover carousel-image"
=======
                    className={`w-100 object-fit-cover carousel-image ${fullWidth ? "full-height" : ""}`}
>>>>>>> db8bc5c8f1048d37238fac80bf3df59b91276fd6:frontend/src/components/common/carouselFade/CarouselFade.jsx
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
