import React from "react";
import { useParams } from "react-router-dom";
import PaintingDetails from "@/components/paintings/paintingDetails/PaintingDetails";
import paintingsData from "@/data/PaintingsData";

const PaintingDetailsPage = () => {
  const { id } = useParams();
  const painting = paintingsData.find(p => p.id === parseInt(id));

  if (!painting) {
    return <p className="text-center mt-5">Painting not found.</p>;
  }

  return (
    <>
      <PaintingDetails {...painting} />
    </>
  );
};

export default PaintingDetailsPage;
