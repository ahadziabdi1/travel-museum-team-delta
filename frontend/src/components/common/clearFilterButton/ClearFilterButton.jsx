import React from "react";
import { Button } from "react-bootstrap";

const ClearFilterButton = ({ onClear }) => {
  return (
    <Button
      variant="outline-primary"
      className="clear-filter-btn"
      onClick={onClear}
    >
      Clear
    </Button>
  );
};

export default ClearFilterButton;
