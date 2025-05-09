import React from "react";
import { InputGroup, Form, DropdownButton, Dropdown } from "react-bootstrap";

export default function ComboInputGroup({ 
  label,
  name,
  value,
  onChange,
  options = [],
  disabled = false,
  required = false,
  variant = "", // default to empty if not provided
}) {
  const handleSelect = (val) => {
    onChange({ target: { name, value: val } });
  };

  return (
    <div className={`gf-input-col ${variant === "brown" ? "combo-brown" : ""}`}>
      <Form.Group controlId={name}>
        <Form.Label>{label}</Form.Label>
        <InputGroup className={variant === "brown" ? "combo-brown" : ""}>
          <DropdownButton
            variant="outline-brown"
            title={label}
            id={`dropdown-${name}`}
          >
            {options.map((opt) => (
              <Dropdown.Item key={opt.value} onClick={() => handleSelect(opt.label)}>
                {opt.label}
              </Dropdown.Item>
            ))}
          </DropdownButton>

          <Form.Control
            name={name}
            type="text"
            value={value}
            onChange={onChange}
            disabled={disabled}
            required={required}
            placeholder={`Enter or choose ${label.toLowerCase()}`}
          />
        </InputGroup>
      </Form.Group>
    </div>
  );
}
