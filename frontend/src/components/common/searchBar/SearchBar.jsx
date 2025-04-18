import React, { useState } from "react";
import { FormControl, InputGroup } from "react-bootstrap";
import { FaSearch, FaTimes } from "react-icons/fa";

const SearchBar = ({
  onChange,
  placeholder = "Search...",
  className = "",
  inputClassName = "",
  icon = <FaSearch />,
  clearIcon = <FaTimes />,
}) => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    onChange(value);
  };

  const clearSearch = () => {
    setSearchQuery("");
    onChange("");
  };

  return (
    <InputGroup
      className={`search-bar w-100 p-2 px-3 mx-auto d-flex align-items-center border shadow-sm rounded-3 ${className}`}
    >
      <InputGroup.Text className="bg-transparent border-0 px-2 search-icon">
        {icon}
      </InputGroup.Text>

      <FormControl
        placeholder={placeholder}
        value={searchQuery}
        onChange={handleInputChange}
        className={`border-0 text-dark p-2 fs-6 fw-medium shadow-none mx-2 form-search ${inputClassName}`}
      />

      {searchQuery && (
        <InputGroup.Text
          role="button"
          onClick={clearSearch}
          className="bg-transparent border-0 text-muted px-2"
        >
          {clearIcon}
        </InputGroup.Text>
      )}
    </InputGroup>
  );
};

export default SearchBar;
