import React, { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import PaintingsCard from "@/components/paintings/paintingsCard/PaintingsCard";
import FilterHeader from "@/components/paintings/filterHeader/FilterHeader";
import PageTitle from "@/components/common/pageTitle/PageTitle";
import SearchBar from "@/components/common/searchBar/SearchBar";
import PaginationComponent from "@/components/common/paginationComponent/PaginationComponent";
import { getAllPaintings, getDistinctStyles } from "@/api/PaintingApi";
import DropdownFilter from "@/components/common/dropDownFilter/DropDownFilter";
import { useSearchParams } from 'react-router-dom';
import { normalizeUrl } from "@/utils/normalizeUrl";


const PaintingsPage = () => {
    const [paintings, setPaintings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [activeStyle, setActiveStyle] = useState("All");
    const [totalPaintings, setTotalPaintings] = useState(0);
    const [styles, setStyles] = useState([]);
    const paintingsPerPage = 6;
    const [searchParams, setSearchParams] = useSearchParams();
    const [currentPage, setCurrentPage] = useState(
        parseInt(searchParams.get('page')) || 1
    );

    const handleStyleChange = (selectedValue) => {
        setActiveStyle(selectedValue || "All");
    };

    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery, activeStyle]);

    useEffect(() => {
        const fetchStyles = async () => {
            try {
                const data = await getDistinctStyles();
                const formattedStyles = [
                    { label: "All", value: "All" },
                    ...data.map(style => ({ label: style, value: style }))
                ];
                setStyles(formattedStyles);
            } catch (err) {
                console.error("Error fetching styles:", err);
            }
        };
        fetchStyles();
    }, []);
    useEffect(() => {
        const fetchPaintings = async () => {
            try {
                setLoading(true);
                const styleValue = activeStyle === "All" ? "" : activeStyle;
                const { data: raw, total } = await getAllPaintings(currentPage, paintingsPerPage, searchQuery, styleValue);
                // normalize each paintingPic_url
                const normalized = raw.map(p => ({
                    ...p,
                    paintingPic_url: normalizeUrl(p.paintingPic_url),
                }));
                setPaintings(normalized);
                setTotalPaintings(total);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };
        fetchPaintings();
    }, [currentPage, searchQuery, activeStyle]);

    const handlePageChange = (page) => {
        setCurrentPage(page);
        const newSearchParams = new URLSearchParams(searchParams);
        newSearchParams.set('page', page);
        setSearchParams(newSearchParams);
    };

    return (
        <>
            <Container className="mt-5">
                <Row className="align-items-center mb-4">
                    <Col xs={12} md={6}>
                        <PageTitle>Paintings</PageTitle>
                    </Col>
                    <Col xs={12} md={6}>
                        <Row className="justify-content-end">
                            <Col xs={12} className="d-flex justify-content-end">
                                <div className="d-flex w-100 gap-3">
                                    <div className="flex-fill">
                                        <SearchBar
                                            onChange={setSearchQuery}
                                            searchQuery={searchQuery}
                                            placeholder="Search for paintings..."
                                            className="custom-search-bar"
                                        />
                                    </div>
                                    <div className="d-flex justify-content-end">
                                        <div className="flex-fill custom-dropdown-wrapper">
                                            <FilterHeader className="custom-filter-header">
                                                <DropdownFilter
                                                    label="Select Style"
                                                    value={activeStyle}
                                                    onChange={handleStyleChange}
                                                    options={styles}
                                                    className="custom-dropdown"
                                                />
                                            </FilterHeader>
                                        </div>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </Col>
                </Row>
            </Container>
            <Container className="mt-5">
                {loading ? (
                    <div className="text-center mt-5">Loading...</div>
                ) : error ? (
                    <div className="text-center mt-5 text-danger">Error: {error}</div>
                ) : (
                    <>
                        {paintings.length > 0 ? (
                            <Row className="g-4">
                                {paintings.map((painting) => (
                                    <Col key={painting.painting_id} xs={12} sm={6} md={6} lg={4}>
                                        <div className="p-3">
                                            <PaintingsCard {...painting} />
                                        </div>
                                    </Col>
                                ))}
                            </Row>
                        ) : (
                            <div className="dark-text text-center my-5 text-muted fs-5">
                                No paintings found.
                            </div>
                        )}
                        <PaginationComponent
                            totalPages={Math.ceil(totalPaintings / paintingsPerPage)}
                            currentPage={currentPage}
                            setCurrentPage={handlePageChange}
                        />
                    </>
                )}
            </Container>
        </>
    );
};
export default PaintingsPage;