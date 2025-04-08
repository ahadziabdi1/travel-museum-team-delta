import React, { useState } from "react";
import ExhibitionBlock from "../../../components/exhibition/exhibitionBlock/ExhibitionBlock";
import exhibitionsData from "../../../data/Exhibitions";
import { Button, ButtonGroup, Row, Col, Container } from "react-bootstrap";
import SearchBar from "../../../components/common/searchBar/SearchBar";
import PaginationComponent from "../../../components/common/paginationComponent/PaginationComponent";

const ExhibitionsPage = () => {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filters = ["All", "Past", "Ongoing", "Upcoming"];
  const exhibitionsPerPage = 5;

  const handleFilterClick = (filter) => {
    setSelectedFilter(filter);
    setCurrentPage(1);
  };

  const today = new Date();

  const filteredExhibitions = exhibitionsData.filter((exhibition) => {
    const nameMatches = exhibition.name.toLowerCase().includes(searchQuery.toLowerCase());

    const startDate = new Date(exhibition.start_date);
    const endDate = new Date(exhibition.end_date);

    let filterMatches = false;

    switch (selectedFilter) {
      case "Past":
        filterMatches = endDate < today;
        break;
      case "Ongoing":
        filterMatches = startDate <= today && today <= endDate;
        break;
      case "Upcoming":
        filterMatches = startDate > today;
        break;
      default:
        filterMatches = true;
    }

    return nameMatches && filterMatches;
  });

  const totalPages = Math.ceil(filteredExhibitions.length / exhibitionsPerPage);
  const indexOfLastExhibition = currentPage * exhibitionsPerPage;
  const indexOfFirstExhibition = indexOfLastExhibition - exhibitionsPerPage;
  const currentExhibitions = filteredExhibitions.slice(indexOfFirstExhibition, indexOfLastExhibition);

  return (
    <Container className="d-flex flex-column align-items-center justify-content-center px-3 px-sm-4 px-md-5">
      <Row className="align-items-center mt-3 mt-sm-4 mb-3 mb-sm-4 w-100 justify-content-between">
        <Col xs={12} md="auto" className="px-0 px-sm-2 px-md-3 mb-3 mb-md-0">
          <ButtonGroup className="d-flex flex-wrap gap-1">
            {filters.map((filter) => (
              <Button
                key={filter}
                onClick={() => handleFilterClick(filter)}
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
              name={exhibition.name}
              date={`${exhibition.start_date} - ${exhibition.end_date}`}
              description={exhibition.description}
              className="mb-3 mb-sm-4"
            />
          ))
        ) : (
          <div className="dark-text text-center my-5 text-muted fs-5">
            No exhibitions found.
          </div>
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

      {totalPages > 1 && (
        <PaginationComponent
          totalPages={totalPages}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      )}
    </Container>
  );
};

export default ExhibitionsPage;