import React, { useState } from "react";
import { Container, Dropdown, ButtonGroup } from "react-bootstrap";
import PaintingsCard from "@/components/paintings/PaintingsCard";
import CustomHr from "@/components/common/HR";
import SearchBar from "@/components/common/CustomSearchBar";
import paintingsData from "@/data/paintingsData";
import { BsPalette } from "react-icons/bs";
import FilterHeader from "@/components/paintings/FilterHeader";


const PaintingsPage = () => {
    const [searchQuery, setSearchQuery] = useState(""); // Search query state
    const [activeStyle, setActiveStyle] = useState("All"); // Active style for filtering

    // Filter paintings based on search query and selected style
    const filteredPaintings = paintingsData.filter((painting) => {
        const matchesTitle = painting.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStyle = activeStyle === "All" || painting.style === activeStyle;
        return matchesTitle && matchesStyle;
    });

    // Grid layout for the paintings based on the number of items
    const containerClass = filteredPaintings.length >= 9 ? "paintings-container multiple" : "paintings-container";

    return (
        <>
            <Container className="mt-5">
                <div className="title-search-wrapper">
                    <h2 className="page_title">
                        <BsPalette className="title-icon" /> Paintings
                    </h2>
                    <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

                    <FilterHeader>
                        {/* <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} /> */}
                        <div className="filter-dropdowns">
                            <Dropdown as={ButtonGroup}>
                                <Dropdown.Toggle variant="outline-secondary" id="dropdown-style">
                                    {activeStyle}
                                </Dropdown.Toggle>
                                <Dropdown.Menu>
                                    {["All", "Abstract", "Realism", "Portrait"].map((style) => (
                                        <Dropdown.Item
                                            key={style}
                                            active={activeStyle === style}
                                            onClick={() => setActiveStyle(style)}
                                        >
                                            {style}
                                        </Dropdown.Item>
                                    ))}
                                </Dropdown.Menu>
                            </Dropdown>
                        </div>
                    </FilterHeader>

                </div>
                <CustomHr />
            </Container>

            <Container className={`mt-5 ${containerClass}`}>
                {filteredPaintings.length > 0 ? (
                    filteredPaintings.map((painting, index) => (
                        <PaintingsCard key={index} {...painting} />
                    ))
                ) : (
                    <p className="text-center mt-4">No paintings found.</p>
                )}
                <CustomHr />
            </Container>
        </>
    );
};

export default PaintingsPage;
