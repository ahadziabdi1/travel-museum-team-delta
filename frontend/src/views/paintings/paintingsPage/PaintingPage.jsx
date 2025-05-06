import React, { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import PaintingsCard from "@/components/paintings/PaintingsCard/PaintingsCard";
import CustomHr from "@/components/common/HR";
import FilterHeader from "@/components/paintings/FilterHeader/FilterHeader";
import PageTitle from "@/components/common/PageTitle";
<<<<<<< HEAD
import SearchBar from "@/components/common/searchBar/SearchBar"; // Import the new SearchBar component
=======
import SearchBar from "@/components/common/searchBar/SearchBar"; 
>>>>>>> 046e7c3ac99f9e5dd9fa4b69b881850f650624c9
import PaginationComponent from "@/components/common/paginationComponent/PaginationComponent";
import { getAllPaintings, getDistinctStyles } from "@/api/PaintingApi";
import DropdownFilter from "@/components/common/dropDownFilter/DropDownFilter";
const PaintingsPage = () => {
    const [paintings, setPaintings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [activeStyle, setActiveStyle] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPaintings, setTotalPaintings] = useState(0);
    const [styles, setStyles] = useState([]);
    const paintingsPerPage = 6;
<<<<<<< HEAD
    // Handle dropdown change
    const handleStyleChange = (selectedValue) => {
        setActiveStyle(selectedValue || "All");
    };
    // Reset page on filter/search change
    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery, activeStyle]);
    // Fetch all distinct styles
=======

    const handleStyleChange = (selectedValue) => {
        setActiveStyle(selectedValue || "All");
    };
    
    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery, activeStyle]);
   
>>>>>>> 046e7c3ac99f9e5dd9fa4b69b881850f650624c9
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
<<<<<<< HEAD
    // Fetch paintings with filters and pagination
=======
    
>>>>>>> 046e7c3ac99f9e5dd9fa4b69b881850f650624c9
    useEffect(() => {
        const fetchPaintings = async () => {
            try {
                setLoading(true);
                const styleValue = activeStyle === "All" ? "" : activeStyle;
                const data = await getAllPaintings(currentPage, paintingsPerPage, searchQuery, styleValue);
<<<<<<< HEAD
                console.log(data); // Debugging line
=======
                console.log(data); 
>>>>>>> 046e7c3ac99f9e5dd9fa4b69b881850f650624c9
                setPaintings(data.data);
                setTotalPaintings(data.total);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };
        fetchPaintings();
    }, [currentPage, searchQuery, activeStyle]);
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
<<<<<<< HEAD
                                            onChange={setSearchQuery}  // Passing setSearchQuery as the onChange function
                                            searchQuery={searchQuery}
                                            placeholder="Search for paintings..."
                                            className="custom-search-bar"  // Optional: You can add any custom classes here
=======
                                            onChange={setSearchQuery}  
                                            searchQuery={searchQuery}
                                            placeholder="Search for paintings..."
                                            className="custom-search-bar"  
>>>>>>> 046e7c3ac99f9e5dd9fa4b69b881850f650624c9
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
<<<<<<< HEAD
                                                    className="custom-dropdown"  // Ensure this is applied to your dropdown
=======
                                                    className="custom-dropdown"  
>>>>>>> 046e7c3ac99f9e5dd9fa4b69b881850f650624c9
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
                            <Row>
                                <Col className="text-center mt-4">No paintings found.</Col>
                            </Row>
                        )}
                        <PaginationComponent
                            totalPages={Math.ceil(totalPaintings / paintingsPerPage)}
                            currentPage={currentPage}
                            setCurrentPage={setCurrentPage}
                        />
                    </>
                )}
                <CustomHr />
            </Container>
        </>
    );
};
export default PaintingsPage;