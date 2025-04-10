import React from 'react';

const Label = ({ children, className }) => {
  const finalClass = className ? `fs-5 ${className}` : 'fs-6';

  return (
    <div className={finalClass}>{children}</div>
  );
};

export default Label;
