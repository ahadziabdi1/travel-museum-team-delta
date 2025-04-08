import React, { useState } from "react";
import { Container, Row, Col, Dropdown, ButtonGroup } from "react-bootstrap";
import PaintingsCard from "@/components/paintings/PaintingsCard/PaintingsCard";
import CustomHr from "@/components/common/HR";
import paintingsData from "@/data/paintingsData";
import FilterHeader from "@/components/paintings/FilterHeader/FilterHeader";
import PageTitle from "@/components/common/PageTitle";
import SearchBarPaintings from "@/components/common/searchBarPaintings/SearchBarPaintings";
import { BsPalette } from "react-icons/bs";

const PaintingsPage = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeStyle, setActiveStyle] = useState("All");

    const filteredPaintings = paintingsData.filter((painting) => {
        const matchesTitle = painting.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStyle = activeStyle === "All" || painting.style === activeStyle;
        return matchesTitle && matchesStyle;
    });

    const containerClass =
        filteredPaintings.length >= 9 ? "paintings-container multiple" : "paintings-container";

    return (
        <>
            <Container className="mt-5">
                <Row className="align-items-center mb-4">
                    <Col xs={12} md={6}>
                        <PageTitle>
                            <BsPalette className="title-icon me-2" />
                            Paintings
                        </PageTitle>
                    </Col>
                    <Col xs={12} md={6}>
                        <Row className="justify-content-end">
                            <Col xs={12} className="d-flex justify-content-end">
                                <div className="d-flex w-100 gap-3" style={{ maxWidth: "600px" }}>
                                    <div className="flex-fill">
                                        <SearchBarPaintings
                                            searchQuery={searchQuery}
                                            setSearchQuery={setSearchQuery}
                                            className="w-100 h-100"
                                        />
                                    </div>
                                    <div className="flex-fill">
                                        <FilterHeader>
                                            <Dropdown as={ButtonGroup} className="filter-dropdowns w-100">
                                                <Dropdown.Toggle
                                                    id="dropdown-style"
                                                    className="dropdown-toggle"
                                                >
                                                    {activeStyle}
                                                </Dropdown.Toggle>
                                                <Dropdown.Menu className="dropdown-menu">
                                                    {["All", "Abstract", "Realism", "Portrait"].map((style) => (
                                                        <Dropdown.Item
                                                            key={style}
                                                            active={activeStyle === style}
                                                            onClick={() => setActiveStyle(style)}
                                                            className="dropdown-item"
                                                        >
                                                            {style}
                                                        </Dropdown.Item>
                                                    ))}
                                                </Dropdown.Menu>
                                            </Dropdown>
                                        </FilterHeader>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </Col>
                </Row>

                <CustomHr />
            </Container>

            <Container className={`mt-5 ${containerClass}`}>
                {filteredPaintings.length > 0 ? (
                    <Row className="g-4">
                        {filteredPaintings.map((painting, index) => (
                            <Col key={index} xs={12} sm={6} md={4}>
                                <div className="p-3">
                                    <PaintingsCard {...painting} />
                                </div>
                            </Col>
                        ))}
                    </Row>
                ) : (
                    <Row>
                        <Col className="text-center mt-4">No paintings found.</Col>
                    </Row>
                )}
                <CustomHr />
            </Container>
        </>
    );
};

export default PaintingsPage;
