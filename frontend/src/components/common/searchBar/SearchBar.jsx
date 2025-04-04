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
            className="search-bar p-2 px-3 mx-auto d-flex align-items-center border shadow-sm w-100 h-100 rounded-3"
        >

            <FormControl
                placeholder="Search exhibitions"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="form-search border-0 text-dark p-2 fs-6 fw-medium shadow-none mx-2"
            />
            <InputGroup.Text
                class="search-icon rounded-pill px-3 py-2 d-flex align-items-center justify-content-center transition"
            >
                <FaSearch />
            </InputGroup.Text>
        </InputGroup>
    );
};

export default SearchBar;