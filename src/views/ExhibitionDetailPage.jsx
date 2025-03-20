import React from "react";
import { useParams } from "react-router-dom";
import exhibitions from "../data/Exhibition";
import styles from "../styles/ExhibitionDetailsPage.module.css";
import ExhibitionBlock from "../components/ExhibitionBlock";

const ExhibitionDetailsPage = () => {
  const { id } = useParams();
  console.log("ID from URL: ", id);

  const exhibition = exhibitions.find((ex) => ex.id === id);
  console.log("Found exhibition: ", exhibition);

  if (!exhibition) {
    return <p>Exhibition not found.</p>;
  }

  return (
    <div className={styles.exhibitionsContainer}>
      <ExhibitionBlock exhibition={exhibition} />
    </div>
  );
};

export default ExhibitionDetailsPage;
