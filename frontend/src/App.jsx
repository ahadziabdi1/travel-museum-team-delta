import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./views/LandingPage";
import Carousel from "./components/Carousel";
import ExhibitionsPage from "./views/ExhibitionsPage";
import ExhibitionDetailPage from "./views/ExhibitionDetailPage";
//import { carouselImages } from "./data/CarouselImages";
import MuseumPage from "./views/MuseumPage";
import PaintingDetailsPage from "./views/PaintingDetailsPage";
import LoginPage from "./views/LoginPage";
import ContactPage from "./views/ContactPage";
import AllPaintingsPage from "./views/AllPaintingsPage"
import AdminPage from "./views/AdminPage";
import CuratorPage from "./views/CuratorPage";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} /> 
        {/* <Route path="/museum" element={<MuseumPage />} /> */}
        {/* <Route path="/" element={<LandingPage />} /> */}
        {/* <Route path="/contact" element={<ContactPage />} /> */}
        {/* <Route path="/museum" element={<MuseumPage />} /> */}
        {/* <Route path="/" element={<Carousel images={carouselImages} linkTo="/exhibitions" />} /> */}
        {/* <Route path="/exhibitions" element={<ExhibitionsPage />} /> */}
        {/* <Route path="/views/exhibitions/:id" element={<ExhibitionDetailPage />} /> */}
        {/* <Route path="/all-paintings" element={<AllPaintingsPage />} /> */}
        {/* <Route path="/painting/:id" element={<PaintingDetailsPage />} /> */}
        {/* <Route path="/login" element={<LoginPage />} /> */}
        <Route path="/" element={<LandingPage />} />
        {/* <Route path="/admin" element={<AdminPage />} />*/}
        {/* <Route path="/curator" element={<CuratorPage />} />}*/}
        {/* <Route path="/museum" element={<MuseumPage />} />*/}
>>>>>>> dev
        {/* <Route
          path="/"
          element={<Carousel images={carouselImages} linkTo="/exhibitions" />}
        /> */}
        {/* <Route path="/exhibitions" element={<ExhibitionsPage />} />*/}
        {/* <Route
          path="/views/exhibitions/:id"
          element={<ExhibitionDetailPage />}
        />*/}
        {/*  <Route path="/all-paintings" element={<AllPaintingsPage />} />*/}
        {/*   <Route path="/painting/:id" element={<PaintingDetailsPage />} />*/}
        {/*  <Route path="/login" element={<LoginPage />} /> */}
      </Routes>
    </Router>
  );
};

export default App;