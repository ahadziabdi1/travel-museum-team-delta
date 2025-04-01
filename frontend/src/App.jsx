import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import 'bootstrap-icons/font/bootstrap-icons.css';
import LandingPage from "./views/LandingPage";
//import Carousel from "./components/Carousel";
import ExhibitionsPage from "./views/ExhibitionsPage";
import ExhibitionDetailPage from "./views/ExhibitionDetailsPage";
//import { carouselImages } from "./data/CarouselImages";
import MuseumPage from "./views/MuseumPage";
import PaintingDetailsPage from "./views/PaintingDetailsPage";
import LoginPage from "./views/LoginPage";
import ContactPage from "./views/ContactPage";
import AllPaintingsPage from "./views/AllPaintingsPage";
import ArtistPage from "./views/ArtistsPage";
import AdminPage from "./views/AdminPage";
import CuratorPage from "./views/CuratorPage";
import RegisterPage from "./views/RegisterPage";;
import MuseumContactForm from "./components/MuseumContactForm";

import PaintingPage from "./views/PaintingPage";

import ProfilePage from "./views/ProfilePage";


const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/museums" element={<MuseumPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/curator" element={<CuratorPage />} />
        {/* <Route path="/" element={<Carousel images={carouselImages} linkTo="/exhibitions" />} /> */}
        <Route path="/exhibitions" element={<ExhibitionsPage />} />
        {/* <Route path="/views/exhibitions/:id" element={<ExhibitionDetailPage />} /> */}
        <Route path="/all-paintings" element={<AllPaintingsPage />} />
        {/* <Route path="/painting/:id" element={<PaintingDetailsPage />} /> */}
        {/* <Route path="/login" element={<LoginPage />} /> */}
        <Route path="/artists" element={<ArtistPage />} />
        {/* <Route path="/login" element={<LoginPage />} /> */}
        <Route path="/register" element={<RegisterPage />}/>
        <Route path="/museum_contact" element={<MuseumContactForm />} />
        <Route path="/paintings" element={<PaintingPage />} />
        {/* <Route path="/register" element={<RegisterPage />}/> */}
        {/* <Route path="/museum_contact" element={<MuseumContactForm />} /> */}
        <Route path="/museum_contact" element={<MuseumContactForm />} /> 
        <Route path="/profile" element={<ProfilePage />} />


      </Routes>
    </Router>
  );
};

export default App;

