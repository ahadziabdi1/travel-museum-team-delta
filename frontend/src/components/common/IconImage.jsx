import React from "react";

const IconImage = ({ iconClass }) => {
  return (
    <i className={`bi bi-${iconClass}`} role="img" aria-label={iconClass}></i>
  );
};

export default IconImage;
