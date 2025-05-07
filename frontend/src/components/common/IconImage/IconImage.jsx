import React from "react";

const IconImage = ({ iconClass, className = "" }) => {
  return (
    <i
      className={`bi bi-${iconClass} ${className}`}
      role="img"
      aria-label={iconClass}
    />
  );
};

export default IconImage;