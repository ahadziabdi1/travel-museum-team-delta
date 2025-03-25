import React, { useState } from "react";
import Exhibition from "../components/Exhibition";
import exhibitionsData from "../data/Exhibition";
import { Button, ButtonGroup, Row, Col, Container } from "react-bootstrap";

const ExhibitionsPage = () => {
  const [selectedFilter, setSelectedFilter] = useState("Ongoing");

  const filters = ["Past", "Ongoing", "Upcoming"];

  const handleFilterClick = (filter) => {
    setSelectedFilter(filter);
  };

  return (
    <Container className="py-4 w-100">
      <Row className="justify-content-center gap-4 mt-4 mb-0 w-100">
        <ButtonGroup>
          {filters.map((filter) => (
            <Button
              key={filter}
              onClick={() => handleFilterClick(filter)}
              variant="custom"
              className={`fw-medium p-2 border-0 transition filterItem cursor-pointer ${
                selectedFilter === filter ? "active" : ""
              }`}
            >
              {filter}
            </Button>
          ))}
        </ButtonGroup>
      </Row>
      {exhibitionsData.map((exhibition) => (
        <Exhibition
          key={exhibition.id}
          id={exhibition.id}
          images={exhibition.images}
          name={exhibition.name}
          date={exhibition.date}
          description={exhibition.description}
        />
      ))}
    </Container>
  );
};

export default ExhibitionsPage;
