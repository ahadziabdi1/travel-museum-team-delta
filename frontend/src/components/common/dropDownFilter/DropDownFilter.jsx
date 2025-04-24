import React from "react";
import { Dropdown } from "react-bootstrap";
import "./DropdownFilter.module.css"; // just to activate scoped classes

const DropdownFilter = ({
  label,
  value,
  options,
  onChange
}) => {
  return (
    <Dropdown onSelect={onChange} className="me-2">
      <Dropdown.Toggle className="dropdown-toggle-custom">
        {value
          ? options.find((opt) => opt.value === value)?.label
          : label}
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
};

export default DropdownFilter;
