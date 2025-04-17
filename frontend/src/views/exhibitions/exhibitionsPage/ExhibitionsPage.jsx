import React, { useEffect, useState } from "react";
import ExhibitionBlock from "@components/exhibition/exhibitionBlock/ExhibitionBlock";
import { Button, ButtonGroup, Row, Col, Container, Spinner, Alert } from "react-bootstrap";
import SearchBar from "@components/common/searchBar/SearchBar";
import PaginationComponent from "@components/common/paginationComponent/PaginationComponent";
import axios from "axios";

const ExhibitionsPage = () => {
  const [exhibitions, setExhibitions] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const exhibitionsPerPage = 5;
  const filters = ["All", "Past", "Ongoing", "Upcoming"];

  // Fetch exhibitions from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:5050/api/exhibitions");
        setExhibitions(Array.isArray(res.data) ? res.data : []);
        setLoading(false);
      } catch {
        setError("Failed to load exhibitions");
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const today = new Date();

  const filteredExhibitions = exhibitions.filter((exhibition) => {
    const name = exhibition.exhibition_name || "";
    const startDate = new Date(exhibition.start_date);
    const endDate = new Date(exhibition.end_date);
    const nameMatches = name.toLowerCase().includes(searchQuery.toLowerCase());

    let filterMatches = true;

    if (selectedFilter === "Past") {
      filterMatches = endDate < today;
    } else if (selectedFilter === "Ongoing") {
      filterMatches = startDate <= today && today <= endDate;
    } else if (selectedFilter === "Upcoming") {
      filterMatches = startDate > today;
    }

    return nameMatches && filterMatches;
  });

  const totalPages = Math.ceil(filteredExhibitions.length / exhibitionsPerPage);
  const indexOfLastExhibition = currentPage * exhibitionsPerPage;
  const indexOfFirstExhibition = indexOfLastExhibition - exhibitionsPerPage;
  const currentExhibitions = filteredExhibitions.slice(indexOfFirstExhibition, indexOfLastExhibition);

  if (loading) {
    return (
      <div className="text-center my-5">
        <Spinner animation="border" />
      </div>
    );
  }

  if (error) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container className="d-flex flex-column align-items-center justify-content-center px-3 px-sm-4 px-md-5">
      <Row className="align-items-center mt-3 mt-sm-4 mb-3 mb-sm-4 w-100 justify-content-between">
        <Col xs={12} md="auto" className="px-0 px-sm-2 px-md-3 mb-3 mb-md-0">
          <ButtonGroup className="d-flex flex-wrap gap-1">
            {filters.map((filter) => (
              <Button
                key={filter}
                onClick={() => {
                  setSelectedFilter(filter);
                  setCurrentPage(1);
                }}
                variant="custom"
                className={`fw-medium border-0 transition dark-text cursor-pointer text-center px-2 px-sm-3 py-1 py-sm-2 ${selectedFilter === filter ? "filterActive dark-text rounded-0 pb-1" : ""
                  }`}
              >
                {filter}
              </Button>
            ))}
          </ButtonGroup>
        </Col>

        <Col xs={12} md={4} lg={4} className="px-0 px-sm-2 px-md-3">
          <SearchBar
            className="w-100"
            onSearch={(query) => {
              setSearchQuery(query);
              setCurrentPage(1);
            }}
            onChange={(query) => setSearchQuery(query)}
          />
        </Col>
      </Row>

      <div className="w-100 px-0 px-sm-2 px-md-3">
        {currentExhibitions.length > 0 ? (
          currentExhibitions.map((exhibition) => (
            <ExhibitionBlock
              key={exhibition.exhibition_id}
              id={exhibition.exhibition_id}
              images={exhibition.images}
              name={exhibition.exhibition_name}
              date={`${exhibition.start_date.slice(0, 10)} - ${exhibition.end_date.slice(0, 10)}`} 
              description={exhibition.exhibition_description}
              className="mb-3 mb-sm-4"
            />
          ))
        ) : (
          <div className="dark-text text-center my-5 text-muted fs-5">No exhibitions found.</div>
        )}
      </div>

      {totalPages > 1 && (
        <div className="w-100 d-flex justify-content-center mt-3 mt-sm-4">
          <PaginationComponent
            totalPages={totalPages}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
        </div>
      )}
    </Container>
  );
};

export default ExhibitionsPage;
