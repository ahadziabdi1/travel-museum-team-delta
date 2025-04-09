import React from 'react';

const Label = ({ children, className }) => {
  return (
    <div className={`fs-5 ${className || ''}`}>{children}</div>
  );
};

export default Label;
