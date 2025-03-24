import React, { useState } from "react";
import Exhibition from "../components/Exhibition";
import exhibitionsData from "../data/Exhibition";

const ExhibitionsPage = () => {
  const [selectedFilter, setSelectedFilter] = useState("Ongoing");

  const filters = ["Past", "Ongoing", "Upcoming"];

  const handleFilterClick = (filter) => {
    setSelectedFilter(filter);
  };

  return (
    <div className="container py-4 w-100">
      <div className="d-flex justify-content-center gap-4 mt-4 mb-0 flex-wrap w-100">
        {filters.map((filter) => (
          <div
            key={filter}
            onClick={() => handleFilterClick(filter)}
            className={`position-relative fs-6 fw-medium cursor-pointer p-2 px-3 transition filterItem ${
              selectedFilter === filter ? "active" : ""
            }`}
          >
            {filter}
          </div>
        ))}
      </div>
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
    </div>
  );
};

export default ExhibitionsPage;
