import React from 'react';
import { Stack } from 'react-bootstrap';

const TitleText = ({ children, className }) => {
  return (
    <Stack>
      <div className={`fw-bold fs-2 lh-sm ${className}`}>{children}</div>
    </Stack>
  );
};

export default TitleText;