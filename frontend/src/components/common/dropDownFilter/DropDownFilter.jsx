import React from "react";
import { Dropdown } from "react-bootstrap";
import "./DropdownFilter.module.css";

export default function DropdownFilter({
  label,
  value,
  options,
  onChange,
}) {
  const selected = options.find(
    (o) => String(o.value) === String(value)
  );
  return (
    <Dropdown
      onSelect={onChange}
      className="dropdown-filter-wrapper"
      align="start"
    >
      <Dropdown.Toggle
        id="dropdown-filter-toggle"
        className="dropdown-toggle-custom"
      >
        {selected ? selected.label : label}
      </Dropdown.Toggle>
      <Dropdown.Menu className="dropdown-menu-custom">
        {options.map((opt) => (
          <Dropdown.Item
            key={opt.value}
            eventKey={opt.value}
            className="dropdown-item-custom"
          >
            {opt.label}
          </Dropdown.Item>
        ))}
      </Dropdown.Menu>
    </Dropdown>
  );
}
