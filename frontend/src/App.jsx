import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Carousel from "./components/Carousel";
import ExhibitionsPage from "./views/ExhibitionsPage";
import ExhibitionDetailPage from "./views/ExhibitionDetailsPage";
import { carouselImages } from "./data/CarouselImages";
import MuseumPage from "./views/MuseumPage";
import PaintingDetailsPage from "./views/PaintingDetailsPage";
import LoginPage from "./views/LoginPage";
import AllPaintingsPage from "./views/AllPaintingsPage";
import ArtistPage from "./views/ArtistsPage";

const App = () => {
  return (
    <Router>
      <Routes>
        {/* <Route path="/museum" element={<MuseumPage />} /> */}
        <Route
          path="/"
          element={<Carousel images={carouselImages} linkTo="/exhibitions" />}
        />
        <Route path="/exhibitions" element={<ExhibitionsPage />} />
        <Route
          path="/views/exhibitions/:id"
          element={<ExhibitionDetailPage />}
        />
        <Route path="/all-paintings" element={<AllPaintingsPage />} />
        <Route path="/painting/:id" element={<PaintingDetailsPage />} />
        {/* <Route path="/login" element={<LoginPage />} /> */}
        {/* <Route path="/artists" element={<ArtistPage />} /> */}
      </Routes>
    </Router>
  );
};

export default App;
