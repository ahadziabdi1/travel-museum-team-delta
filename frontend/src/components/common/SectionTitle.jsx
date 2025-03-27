import React from 'react';
import { Stack } from 'react-bootstrap';

const TitleText = ({ children }) => {
  return (
    <Stack>
      <div className="fw-bold fs-2 lh-sm">{children}</div>
    </Stack>
  );
};

export default TitleText;
