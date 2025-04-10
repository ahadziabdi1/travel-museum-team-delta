import React from "react";

const Description = ({ children, className }) => {
  return (
      <div className={className}> 
        <p className="fs-6 descCustom">{children}</p>
      </div>
    );
  };

export default Description;