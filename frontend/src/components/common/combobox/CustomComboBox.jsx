import React from "react";
import { Form } from "react-bootstrap";

const CustomComboBox = ({ label, options, value, onChange, className }) => {
  return (
    <div className={`d-flex flex-column me-3 ${className}`}>
      <Form.Label className="fw-semibold text-dark mb-1">{label}</Form.Label>
      <Form.Select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="combo-select"
      >
        <option value="">All</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </Form.Select>
    </div>
  );
};

export default CustomComboBox;
