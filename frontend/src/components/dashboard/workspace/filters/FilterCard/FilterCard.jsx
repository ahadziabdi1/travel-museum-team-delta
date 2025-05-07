import React from "react";
import { Form } from "react-bootstrap";
import DropdownFilter from "@common/dropdownFilter/DropdownFilter";

export default function FilterCard({ filters, filterValues, onFilterChange }) {
  return (
    <div className="dropdown-filter d-inline-flex align-items-center">
      <Form.Label className="mr-2 mb-0 font-weight-bold">Filter by:</Form.Label>
      {filters.map(f => (
        <DropdownFilter
          key={f.key}
          className="mr-2"
          label={f.label}
          value={filterValues[f.key]}
          options={f.options}
          onChange={val => onFilterChange(f.key, val)}
        />
      ))}
    </div>
  );
}
