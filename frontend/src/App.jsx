import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
<<<<<<< HEAD
<<<<<<< HEAD

import 'bootstrap-icons/font/bootstrap-icons.css';

// import 'bootstrap-icons/font/bootstrap-icons.css';
import LandingPage from "./views/landingPage/LandingPage";

// import ExhibitionsPage from "./views/ExhibitionsPage";
// import ExhibitionDetailPage from "./views/ExhibitionDetailsPage";
// import MuseumPage from "./views/MuseumPage";

=======
=======
>>>>>>> 408c4ae9775e693e3a9878eee53c121ca5522680
import 'bootstrap-icons/font/bootstrap-icons.css';

import LandingPage from "./views/landingPage/LandingPage";

import ExhibitionsPage from "./views/exhibitions/exhibitionsPage/ExhibitionsPage";
// import ExhibitionDetailPage from "./views/ExhibitionDetailsPage";
// import MuseumPage from "./views/MuseumPage";
<<<<<<< HEAD
>>>>>>> 408c4ae9775e693e3a9878eee53c121ca5522680
=======
>>>>>>> 408c4ae9775e693e3a9878eee53c121ca5522680
// import PaintingDetailsPage from "./views/PaintingDetailsPage";
// import LoginPage from "./views/LoginPage";
// import ContactPage from "./views/ContactPage";
// import AllPaintingsPage from "./views/AllPaintingsPage";
// import ArtistPage from "./views/ArtistsPage";
// import AdminPage from "./views/AdminPage";
// import CuratorPage from "./views/CuratorPage";
// import RegisterPage from "./views/RegisterPage";;
// import MuseumContactForm from "./components/landingSections/MuseumContactForm";
<<<<<<< HEAD
<<<<<<< HEAD
import PaintingPage from "./views/paintings/PaintingPage";
=======
// import PaintingPage from "./views/paintings/PaintingPage";
>>>>>>> 408c4ae9775e693e3a9878eee53c121ca5522680
=======
// import PaintingPage from "./views/paintings/PaintingPage";
>>>>>>> 408c4ae9775e693e3a9878eee53c121ca5522680
// import PaintingPage from "./views/PaintingPage";

// import ProfilePage from "./views/ProfilePage";


const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        {/* <Route path="/museums" element={<MuseumPage />} /> */}
        {/* <Route path="/admin" element={<AdminPage />} /> */}
        {/* <Route path="/curator" element={<CuratorPage />} /> */}
<<<<<<< HEAD
<<<<<<< HEAD
        {/* <Route path="/exhibitions" element={<ExhibitionsPage />} /> */}
        {/* <Route path="/views/exhibitions/:id" element={<ExhibitionDetailPage />} /> */}
=======
        <Route path="/exhibitions" element={<ExhibitionsPage />} />
        {/* <Route path="/exhibitions/:id" element={<ExhibitionDetailPage />} /> */}
>>>>>>> 408c4ae9775e693e3a9878eee53c121ca5522680
=======
        <Route path="/exhibitions" element={<ExhibitionsPage />} />
        {/* <Route path="/exhibitions/:id" element={<ExhibitionDetailPage />} /> */}
>>>>>>> 408c4ae9775e693e3a9878eee53c121ca5522680
        {/* <Route path="/all-paintings" element={<AllPaintingsPage />} /> */}
        {/* <Route path="/artists" element={<ArtistPage />} /> */}
        {/* <Route path="/signin" element={<LoginPage />} /> */}
        {/* <Route path="/signup" element={<RegisterPage />} /> */}
        {/* <Route path="/museum_contact" element={<MuseumContactForm />} /> */}
<<<<<<< HEAD
<<<<<<< HEAD
        <Route path="/paintings" element={<PaintingPage />} />
=======
        {/* <Route path="/paintings" element={<PaintingPage />} /> */}
>>>>>>> 408c4ae9775e693e3a9878eee53c121ca5522680
=======
        {/* <Route path="/paintings" element={<PaintingPage />} /> */}
>>>>>>> 408c4ae9775e693e3a9878eee53c121ca5522680
        {/* <Route path="/profile" element={<ProfilePage />} /> */}
      </Routes>
    </Router>
  );
};

export default App;

