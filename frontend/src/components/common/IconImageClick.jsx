import React, { useState } from "react";

const IconImageClick = ({ iconClass }) => {
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = () => {
    setIsClicked(!isClicked);
  };

  return (
    <i
      className={`bi ${isClicked ? "bi-bookmark-fill text-warning" : `bi-${iconClass}`} bookmark`}
      role="img"
      aria-label={iconClass}
      onClick={handleClick}
      style={{ cursor: "pointer" }}
    ></i>
  );
};

export default IconImageClick;
