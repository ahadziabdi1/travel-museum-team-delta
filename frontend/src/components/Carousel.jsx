import React, { useEffect, useState, useCallback } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import styles from "../styles/Carousel.module.css";

const Carousel = ({ images, linkTo = "" }) => {
  // Ensure only 3 images are displayed
  //const displayedImages = images.slice(0, 3);

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  }, [images.length]);

  const prevSlide = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + images.length) % images.length
    );
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <div className="position-relative w-100 max-w-90vh d-flex align-items-center justify-content-center overflow-hidden mx-auto carouselContainer">
      <div className="position-relative d-flex align-items-center justify-content-center w-100">
        <div>
          <button
            className="carousel-control-prev"
            type="button"
            onClick={prevSlide}
          >
            <span
              className={`carousel-control-prev-icon ${styles.customArrow}`}
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Previous</span>
          </button>
        </div>
        {images.map((src, index) => {
          const totalImages = images.length;
          let position = (index - currentIndex + totalImages) % totalImages;
          if (position > Math.floor(totalImages / 2)) {
            position -= totalImages;
          }

          const image = (
            <img
              src={src}
              className="carouselItem "
              alt={`Slide ${index + 1}`}
              width={800}
              height={600}
            />
          );

          return (
            <div
              key={index}
              className={styles.imageWrapper}
              data-position={position}
            >
              {linkTo ? <Link to={linkTo}>{image}</Link> : image}
            </div>
          );
        })}
        <div>
          <button
            className="carousel-control-next"
            type="button"
            onClick={nextSlide}
          >
            <span
              className={`carousel-control-next-icon ${styles.customArrow}`}
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Carousel;
