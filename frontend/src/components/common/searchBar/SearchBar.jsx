import React, { useState } from "react"; //useEffect
import { FormControl, InputGroup } from "react-bootstrap";
import { FaSearch, FaTimes } from "react-icons/fa";

const SearchBar = ({ onSearch, onChange }) => {
    const [searchQuery, setSearchQuery] = useState("");

    const handleSearch = () => {
        if (searchQuery.trim() !== "") {
            onSearch(searchQuery.trim());
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    };

    const clearSearch = () => {
        setSearchQuery("");
        onSearch("");
        if (onChange) onChange("");
    };

    return (
        <InputGroup className="search-bar w-100 p-2 px-3 mx-auto d-flex align-items-center border shadow-sm rounded-3">
            <FormControl
                placeholder="Search exhibitions"
                value={searchQuery}
                onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (onChange) onChange(e.target.value);
                }}
                onKeyDown={handleKeyDown}
                className="form-search border-0 text-dark p-2 fs-6 fw-medium shadow-none mx-2"
            />
            {searchQuery && (
                <InputGroup.Text
                    role="button"
                    onClick={clearSearch}
                    className="bg-transparent border-0 text-muted px-2"
                >
                    <FaTimes />
                </InputGroup.Text>
            )}
            {/* Optional: Uncomment for search button */}
            {/* <InputGroup.Text
                role="button"
                onClick={handleSearch}
                className="search-icon rounded-pill px-3 py-2 d-flex align-items-center justify-content-center transition"
            >
                <FaSearch />
            </InputGroup.Text> */}
        </InputGroup>
    );
};

export default SearchBar;
