import React, { useState } from "react";
import ArtistCard from "../components/ArtistCard";
import { artistData } from "../data/ArtistsData";

function ArtistPage() {
  const [currentPage, setCurrentPage] = useState(0);
  const cardsPerPage = 4;

  const totalPages = Math.ceil(artistData.length / cardsPerPage);

  const handlePrev = () => {
    setCurrentPage(currentPage === 0 ? totalPages - 1 : currentPage - 1);
  };

  const handleNext = () => {
    setCurrentPage(currentPage === totalPages - 1 ? 0 : currentPage + 1);
  };

  const startIndex = currentPage * cardsPerPage;
  const currentCards = artistData.slice(startIndex, startIndex + cardsPerPage);

  return (
    <div>
      <h1 className="pt-5 px-5">Artists</h1>

      <div className="d-flex flex-row justify-content-center align-items-center p-3">
        <button
          className="btn btn-outline-primary me-2 btn-color"
          onClick={handlePrev}
        >
          <i className="bi bi-arrow-left"></i>
        </button>
        <div className="d-flex flex-row flex-wrap justify-content-center">
          {currentCards.map((artist, index) => (
            <div key={index} className="m-2">
              <ArtistCard artist={artist} />
            </div>
          ))}
        </div>
        <button
          className="btn btn-outline-primary ms-2 btn-color"
          onClick={handleNext}
        >
          <i className="bi bi-arrow-right"></i>
        </button>
      </div>
    </div>
  );
}

export default ArtistPage;
