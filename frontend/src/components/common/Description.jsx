import React from "react";

const Description = ({ children, className }) => {
  return (
      <div className={className}> 
        <p className="fs-6">{children}</p> 
      </div>
    );
  };

export default Description;