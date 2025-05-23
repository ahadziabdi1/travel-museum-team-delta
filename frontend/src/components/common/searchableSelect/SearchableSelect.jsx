import React from "react";
import Select from "react-select";

export default function SearchableSelect({
  label,
  options = [],
  value,
  onChange,
  placeholder,
  isDisabled = false,
  className = "",
  hideLabel = false,
}) {
  return (
    <div className={`searchable-select-wrapper mb-3 ${className}`}>
      {!hideLabel && label && (
        <label className="form-label fw-semibold mb-1">{label}</label>
      )}
      <Select
        options={options}
        value={value || null} 
        onChange={onChange} 
        isSearchable
        isDisabled={isDisabled}
        placeholder={placeholder || `Select ${label?.toLowerCase() || ""}`}
        classNamePrefix="react-select"
      />
    </div>
  );
}
