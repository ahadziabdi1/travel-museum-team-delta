import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const CustomHr = ({ className = "my-4" }) => {
  return <hr className={`border-white border-2 mb-0 ${className}`} />;
};

export default CustomHr;
