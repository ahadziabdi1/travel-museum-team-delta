import React, { useState } from "react";
import styles from "./IconImage.module.css"; // use CSS modules properly

const IconImageClick = () => {
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = () => {
    setIsClicked(!isClicked);
  };

  return (
    <i
      className={`bi ${isClicked ? "bi-bookmark-fill text-warning" : "bi-bookmark"} ${styles.iconBookmark} ${isClicked ? styles.clicked : ""}`}
      role="img"
      aria-label="bookmark"
      onClick={handleClick}
    ></i>
  );
};

export default IconImageClick;
