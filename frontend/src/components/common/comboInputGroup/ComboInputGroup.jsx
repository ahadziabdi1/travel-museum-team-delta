// src/components/common/comboInputGroup/ComboInputGroup.jsx
import React, { useState, useEffect } from "react";
import { InputGroup, Form, DropdownButton, Dropdown } from "react-bootstrap";

export default function ComboInputGroup({
  label,
  name,
  value,        // this is the currently-selected id
  onChange,     // expects { target: { name, value: <id> } }
  options = [], // array of { value: id, label: name }
  disabled = false,
  required = false,
  variant = "", // e.g. "brown"
}) {
  // Local state to hold the *displayed* artist name
  const [display, setDisplay] = useState("");

  // Whenever the selected `value` (id) or options change, sync the display
  useEffect(() => {
    const sel = options.find(o => o.value === value);
    setDisplay(sel ? sel.label : "");
  }, [value, options]);

  // when you pick from the dropdown, push the id into the form AND update display
  const handleSelect = (id, label) => {
    onChange({ target: { name, value: id } });
    setDisplay(label);
  };

  // if the user types, just update the display
  const handleInputChange = e => {
    setDisplay(e.target.value);
  };

  // on blur, try to match the typed name back to an id
  const handleBlur = () => {
    const match = options.find(
      o => o.label.toLowerCase().trim() === display.toLowerCase().trim()
    );
    if (match) {
      onChange({ target: { name, value: match.value } });
      setDisplay(match.label);
    } else {
      // no existing style matched so save whatever was typed
      onChange({ target: { name, value: display } });
    }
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
            {options.map(opt => (
              <Dropdown.Item
                key={opt.value}
                onClick={() => handleSelect(opt.value, opt.label)}
              >
                {opt.label}
              </Dropdown.Item>
            ))}
          </DropdownButton>

          <Form.Control
            name={name}
            type="text"
            value={display}
            onChange={handleInputChange}
            onBlur={handleBlur}
            disabled={disabled}
            required={required}
            placeholder={`Enter or choose ${label.toLowerCase()}`}
          />
        </InputGroup>
      </Form.Group>
    </div>
  );
}
