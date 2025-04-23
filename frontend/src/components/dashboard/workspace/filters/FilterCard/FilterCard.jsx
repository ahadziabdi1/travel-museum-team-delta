import React from "react";
import { Card, Stack, Form } from "react-bootstrap";
import DropdownFilter from "@common/dropdownFilter/DropdownFilter";
import ClearFilterButton from "@common/clearFilterButton/ClearFilterButton";

const FilterCard = ({ filters = [], filterValues = {}, onFilterChange }) => {
  return (
    <Card className="filter-card rounded-3  px-3 py-2 shadow-sm">
      <Stack direction="horizontal" gap={2} className="flex-wrap align-items-center">
        <Form.Label className="filter-label fw-semibold mb-0">Filter by:</Form.Label>

        {filters.map((f) => (
          <DropdownFilter
            key={f.key}
            label={f.label}
            value={filterValues[f.key]}
            options={f.options}
            onChange={(val) => onFilterChange(f.key, val)}
          />
        ))}

      </Stack>
    </Card>
  );
};

export default FilterCard;
