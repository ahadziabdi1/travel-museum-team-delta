import React from "react";
import { useParams } from "react-router-dom";

const ExhibitionDetailPage = () => {
  const { exhibitionName } = useParams(); // Get the exhibition name from the URL

  return (
    <div>
      <h1>Exhibition Details</h1>
      <p>Details for the exhibition: {decodeURIComponent(exhibitionName)}</p>
    </div>
  );
};

export default ExhibitionDetailPage;
