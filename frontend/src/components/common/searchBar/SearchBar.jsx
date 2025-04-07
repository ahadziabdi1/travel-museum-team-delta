import React, { useState, useEffect } from "react"; //useEffect
import { FormControl, InputGroup } from "react-bootstrap";
import { FaSearch, FaTimes } from "react-icons/fa";

const SearchBar = ({ onSearch, onChange }) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [placeholder, setPlaceholder] = useState(getPlaceholder());

    function getPlaceholder() {
        const width = window.innerWidth;
        if (width >= 768 && width < 1024) {
            return "Search...";
        }
        return "Search exhibitions";
    }

    const handleResize = () => {
        setPlaceholder(getPlaceholder());
    };

    useEffect(() => {
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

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
            <InputGroup.Text
                role="button"
                className="search-icon rounded-pill border-0 px-3 py-2 d-flex align-items-center justify-content-center transition"
            >
                <FaSearch />
            </InputGroup.Text>
            <FormControl
                placeholder={placeholder}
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
        </InputGroup>
    );
};

export default SearchBar;
