import React, { useState } from "react";
import { Container } from "react-bootstrap";
import PaintingsCard from "@/components/paintings/PaintingsCard";
import CustomHr from "@/components/common/HR";
import PageTitle from "@/components/common/PageTitle";
import SearchBar from "@/components/common/CustomSearchBar";
import paintingsData from "@/data/paintingsData";
import { BsPalette } from "react-icons/bs";


const PaintingsPage = () => {
    const [searchQuery, setSearchQuery] = useState("");

    // Filter paintings based on search query
    const filteredPaintings = paintingsData.filter((painting) =>
        painting.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Determine the grid layout based on the number of paintings
    const containerClass = filteredPaintings.length >= 9 ? "paintings-container multiple" : "paintings-container";

    return (
        <>
            <Container className="mt-5">
                <div className="title-search-wrapper">
                    <h2 className="page-title">
                        <BsPalette className="title-icon" /> Paintings
                    </h2>
                    <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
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
