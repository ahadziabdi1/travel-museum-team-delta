import React, { useState } from "react";
import ExhibitionBlock from "../../components/exhibition/exhibitionBlock/ExhibitionBlock";
import exhibitionsData from "../../data/Exhibitions";
import { Button, ButtonGroup, Row, Col, Container } from "react-bootstrap";
const ExhibitionsPage = () => {
  const [selectedFilter, setSelectedFilter] = useState("Ongoing");
  const filters = ["Past", "Ongoing", "Upcoming"];
  const handleFilterClick = (filter) => {
    setSelectedFilter(filter);
  };
  return (
    <Container className="d-flex flex-column align-items-center justify-content-center">
      <Row className="justify-content-center mt-4 mb-0 w-100">
        <Col xs="auto" className="d-flex justify-content-center">
          <ButtonGroup className="d-flex p-3">
            {filters.map((filter) => (
              <Button
                key={filter}
                onClick={() => handleFilterClick(filter)}
                variant="custom"
                className={`fw-medium border-0 transition filterItem cursor-pointer flex-grow-1 position-relative flex-grow-1 text-center min-w-120 ${
                  selectedFilter === filter ? "filterActive" : ""
                }`}
              >
                {filter}
              </Button>
            ))}
          </ButtonGroup>
        </Col>
      </Row>
      {exhibitionsData.map((exhibition) => (
        <ExhibitionBlock
          key={exhibition.exhibition_id}
          id={exhibition.exhibition_id}
          images={exhibition.images}
          name={exhibition.name}
          date={exhibition.start_date + " - " + exhibition.end_date}
          description={exhibition.description}
        />
      ))}
    </Container>
  );
};

export default ExhibitionsPage;