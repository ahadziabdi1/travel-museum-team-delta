import React from 'react';
import { Stack } from 'react-bootstrap';

const PaintingTitle = ({ children }) => {
  return (
    <Stack>
      <div className="painting_title">{children}</div>
    </Stack>
  );
};

export default PaintingTitle;
