import React from "react";
import Select from "react-select";

export default function SearchableSelect({
  label,
  options = [],
  value,
  onChange,
  placeholder,
  isDisabled = false,
  className = ""
}) {
  const selected = options.find((o) => o.value === value) || null;

  return (
    <div className={`searchable-select-wrapper mb-3 ${className}`}>
      {label && <label className="form-label fw-semibold mb-1">{label}</label>}
      <Select
        options={options}
        value={selected}
        onChange={(opt) => onChange(opt?.value)}
        isSearchable
        isDisabled={isDisabled}
        placeholder={placeholder || `Select ${label?.toLowerCase() || ""}`}
        classNamePrefix="react-select"
      />
    </div>
  );
}
