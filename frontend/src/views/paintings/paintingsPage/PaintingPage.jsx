import React, { useState, useEffect } from "react";
import { Container, Row, Col, Dropdown, ButtonGroup } from "react-bootstrap";
import axios from "axios";
import PaintingsCard from "@/components/paintings/PaintingsCard/PaintingsCard";
import CustomHr from "@/components/common/HR";
import FilterHeader from "@/components/paintings/FilterHeader/FilterHeader";
import PageTitle from "@/components/common/PageTitle";
import SearchBarPaintings from "@/components/common/searchBarPaintings/SearchBarPaintings";
import { BsPalette } from "react-icons/bs";


const PaintingsPage = () => {
    const [paintings, setPaintings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [activeStyle, setActiveStyle] = useState("All");

    useEffect(() => {
        axios
            .get("http://localhost:5050/api/paintings/")
            .then((res) => {
                setPaintings(res.data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    const filteredPaintings = paintings.filter((painting) => {
        const matchesTitle = painting.painting_title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStyle = activeStyle === "All" || painting.style === activeStyle;
        return matchesTitle && matchesStyle;
    });

    const containerClass =
        filteredPaintings.length >= 9 ? "paintings-container multiple" : "paintings-container";

    if (loading) return <div className="text-center mt-5">Loading...</div>;
    if (error) return <div className="text-center mt-5 text-danger">Error: {error}</div>;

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
                                <div className="d-flex w-100 gap-3">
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
                        {filteredPaintings.map((painting) => (
                            <Col key={painting.painting_id} xs={12} sm={6} md={6} lg={4}>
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
