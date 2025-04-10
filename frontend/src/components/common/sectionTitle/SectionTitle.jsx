import React from 'react';
import { Stack } from 'react-bootstrap';

const SectionTitle = ({ children, className = "" }) => {

  return (
    <Stack>
      <div className={`fs-4 lh-sm text-capitalize ${className}`}>
        {children}
      </div>
    </Stack>
  );
};

export default SectionTitle;

