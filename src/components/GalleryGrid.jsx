import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "../styles/GalleryGrid.module.css";
import paintings from "../data/paintings"; 

const GalleryGrid = ({ exhibition }) => {
  const navigate = useNavigate();

  const handleImageClick = (imageUrl) => {
    const painting = paintings.find((p) => p.image_url === imageUrl);

    if (painting) {
      navigate(`/painting/${painting.painting_id}`);
    } else {
      alert("No details found for this painting.");
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Paintings</h2>
      <div className={styles.grid}>
        {exhibition.images.map((image, index) => (
          <div
            key={index}
            className={styles.imageWrapper}
            onClick={() => handleImageClick(image)}
          >
            <img
              src={image}
              alt={`Exhibition Image ${index + 1}`}
              className={styles.image}
            />
          </div>
        ))}
      </div>
      <div className={styles.viewMoreBtn}>
        <button onClick={() => navigate(`/all-paintings`)}>View More</button>
      </div>
    </div>
  );
};

export default GalleryGrid;
