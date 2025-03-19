// src/views/MuseumsPage.jsx
import React from "react";
import MuseumCard from "@/components/MuseumCard"; // Make sure the path is correct
import { museumsData } from "../data/MuseumsData";
import styles from "@/styles/MuseumPage.module.css";

const MuseumsPage = () => {
  return (
    <div className={styles.museumPage}>
      <div className={styles.container}>
        <h1 className={styles.title}>In collaboration with</h1>
        <div className={styles.row}>
          {museumsData.map((museum, index) => (
            <MuseumCard key={index} {...museum} /> // Spread the museum data as props
          ))}
        </div>
      </div>
    </div>
  );
};

export default MuseumsPage;
