import React from "react";
import { InputGroup, FormControl } from "react-bootstrap";
import { BsSearch } from "react-icons/bs";

const SearchBarPaintings = ({ searchQuery, setSearchQuery, placeholder = "Search paintings..." }) => {
    return (
        <div className="search-bar-wrapper">
            <InputGroup className="search-bar-container">
                <InputGroup.Text className="search-icon">
                    <BsSearch />
                </InputGroup.Text>
                <FormControl
                    type="text"
                    className="search-bar"
                    placeholder={placeholder}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </InputGroup>
        </div>

    );
};

export default SearchBarPaintings;
