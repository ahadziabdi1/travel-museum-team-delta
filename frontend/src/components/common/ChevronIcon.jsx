import React from "react";

const ChevronIcon = ({ isOpen }) => {
  return <i className={`bi bi-chevron-${isOpen ? "up" : "down"} ms-auto`} />;
};

export default ChevronIcon;
