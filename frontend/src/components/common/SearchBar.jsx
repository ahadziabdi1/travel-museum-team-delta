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
    <InputGroup
      className="search-bar border-0 rounded-3"
    >
      <DropdownButton
        variant="light"
        title={selectedFilter}
        onSelect={handleSelect}
        style={{
          backgroundColor: "transparent",
          border: "none",
          fontWeight: "bold",
          color: "#333",
        }}
      >
        <Dropdown.Item eventKey="All">All</Dropdown.Item>
        <Dropdown.Item eventKey="Past">Past</Dropdown.Item>
        <Dropdown.Item eventKey="Ongoing">Ongoing</Dropdown.Item>
        <Dropdown.Item eventKey="Upcoming">Upcoming</Dropdown.Item>
      </DropdownButton>
      <FormControl
        placeholder="Search exhibitions"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={{
          border: "none",
          backgroundColor: "transparent",
          color: "#333",
          padding: "10px",
          fontSize: "16px",
          fontWeight: "500",
          outline: "none",
          boxShadow: "none",
        }}
      />
      <InputGroup.Text
        style={{
          backgroundColor: "#9b1c31",
          color: "#ffffff",
          cursor: "pointer",
          borderRadius: "50px",
          padding: "10px 15px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "background-color 0.3s",
        }}
      >
        <FaSearch />
      </InputGroup.Text>
    </InputGroup>
  );
};

export default SearchBar;