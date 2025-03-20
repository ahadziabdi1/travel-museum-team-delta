import React from "react";
import styles from "../styles/GalleryGrid.module.css";

interface GalleryGridProps {
  exhibition: {
    id: string;
    name: string;
    images: string[];
  };
}

const GalleryGrid: React.FC<GalleryGridProps> = ({ exhibition }) => {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Paintings</h2>
      <div className={styles.grid}>
        {exhibition.images.map((image, index) => (
          <div key={index} className={styles.imageWrapper}>
            <img src={image} alt={`Exhibition Image ${index + 1}`} className={styles.image} />
          </div>
        ))}
      </div>
      <div className={styles.viewMoreBtn}>
      <button>View More</button>
      </div>
    </div>
  );
};

export default GalleryGrid;
