import React, { useState, useEffect } from "react";
import { FormControl, InputGroup } from "react-bootstrap";
import { FaSearch, FaTimes } from "react-icons/fa";

const SearchBar = ({
    onSearch,
    onChange,
    placeholder: customPlaceholder,
    responsivePlaceholder = true,
    className = "",
    inputClassName = "",
    icon = <FaSearch />,
    clearIcon = <FaTimes />,
}) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [placeholder, setPlaceholder] = useState(getPlaceholder());

    function getPlaceholder() {
        if (!responsivePlaceholder) return customPlaceholder || "Search";
        const width = window.innerWidth;
        if (width >= 768 && width < 1024) {
            return "Search...";
        }
        return customPlaceholder || "Search exhibitions";
    }

    const handleResize = () => {
        setPlaceholder(getPlaceholder());
    };

    useEffect(() => {
        if (responsivePlaceholder) {
            window.addEventListener("resize", handleResize);
            return () => window.removeEventListener("resize", handleResize);
        }
    }, [responsivePlaceholder]);

    const handleSearch = () => {
        const trimmed = searchQuery.trim();
        if (trimmed !== "") {
            onSearch(trimmed);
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
        onChange?.("");
    };

    return (
        <InputGroup className={`search-bar w-100 p-2 px-3 mx-auto d-flex align-items-center border shadow-sm rounded-3 ${className}`}>
            <InputGroup.Text
                role="button"
                className="search-icon rounded-pill border-0 px-3 py-2 d-flex align-items-center justify-content-center transition"
            >
                {icon}
            </InputGroup.Text>
            <FormControl
                placeholder={placeholder}
                value={searchQuery}
                onChange={(e) => {
                    setSearchQuery(e.target.value);
                    onChange?.(e.target.value);
                }}
                onKeyDown={handleKeyDown}
                className={`form-search border-0 text-dark p-2 fs-6 fw-medium shadow-none mx-2 ${inputClassName}`}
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
