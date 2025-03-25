import React from "react";

const IconImage = ({ iconClass }) => {
  return <i className={`bi ${iconClass}`} role="img" aria-label={iconClass}></i>;
};

export default IconImage;
