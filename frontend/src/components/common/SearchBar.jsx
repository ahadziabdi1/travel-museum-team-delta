import React, { useState } from "react";
import { Dropdown, DropdownButton, FormControl, InputGroup } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";

const SearchBar = () => {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const handleSelect = (eventKey) => {
    setSelectedFilter(eventKey);
  };

  return (
    <InputGroup className="mb-3">
      <DropdownButton
        variant="light"
        title={selectedFilter}
        onSelect={handleSelect}
      >
        <Dropdown.Item eventKey="All">All</Dropdown.Item>
        <Dropdown.Item eventKey="Recent">Recent</Dropdown.Item>
        <Dropdown.Item eventKey="Popular">Popular</Dropdown.Item>
      </DropdownButton>
      <FormControl
        placeholder="Search"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <InputGroup.Text>
        <FaSearch />
      </InputGroup.Text>
    </InputGroup>
  );
};

export default SearchBar;
