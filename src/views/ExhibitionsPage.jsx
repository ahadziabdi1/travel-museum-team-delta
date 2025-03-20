import React, { useState } from "react";
import Exhibition from "../components/Exhibition";
import exhibitionsData from "../data/Exhibition";
import styles from "../styles/ExhibitionsPage.module.css";

const ExhibitionsPage = () => {
  const [selectedFilter, setSelectedFilter] = useState("Ongoing");

  const filters = ["Past", "Ongoing", "Upcoming"];

  const handleFilterClick = (filter) => {
    setSelectedFilter(filter);
  };

  return (
    <div className={styles.container}>
      <div className={styles.filterBar}>
        {filters.map((filter) => (
          <div
            key={filter}
            onClick={() => handleFilterClick(filter)}
            className={`${styles.filterItem} ${
              selectedFilter === filter ? styles.active : ""
            }`}
          >
            {filter}
          </div>
        ))}
      </div>
      {exhibitionsData.map((exhibition, index) => (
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
