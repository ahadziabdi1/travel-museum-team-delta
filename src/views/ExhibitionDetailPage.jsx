import React from "react";
import { useParams } from "react-router-dom";
import Exhibition from "../components/Exhibition";
import exhibitionsData from "../data/Exhibition";

const ExhibitionDetailPage = () => {
  const { exhibitionName } = useParams(); 

  return (
    <div>
      <h1>Exhibition Details</h1>
      <p>Details for the exhibition: {decodeURIComponent(exhibitionName)}</p>
      {exhibitionsData.map((exhibition, index) => (
        <Exhibition
          key={index}
          images={exhibition.images}
          name={exhibition.name}
          date={exhibition.date}
          description={exhibition.description}
        />
      ))}
    </div>
  );
};

export default ExhibitionDetailPage;
