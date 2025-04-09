import React from "react";
import { useParams } from "react-router-dom";
import PaintingDetails from "@/components/painting_details/PaintingDetails";
import paintingsData from "@/data/PaintingsData";
// import Header from "@/components/Header";
// import Footer from "@/components/Footer";

const PaintingDetailsPage = () => {
  const { id } = useParams();
  const painting = paintingsData.find(p => p.id === parseInt(id));
//   console.log(painting);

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
