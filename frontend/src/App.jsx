import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { Routes, Route, Link } from "react-router-dom";
import 'bootstrap-icons/font/bootstrap-icons.css';
import ProtectedRoute from "@/router/ProtectedRoute";
import LandingPage from "./views/landingPage/LandingPage";
import SigninPage from "./views/signinPage/SigninPage";
import ExhibitionsPage from "./views/exhibitions/exhibitionsPage/ExhibitionsPage";
import PaintingsPage from "./views/paintings/PaintingPage";
// import ExhibitionDetailPage from "./views/ExhibitionDetailsPage";
// import MuseumPage from "./views/MuseumPage";
// import PaintingDetailsPage from "./views/PaintingDetailsPage";
// import LoginPage from "./views/LoginPage";
// import ContactPage from "./views/ContactPage";
// import AllPaintingsPage from "./views/AllPaintingsPage";
// import ArtistPage from "./views/ArtistsPage";
// import AdminPage from "./views/AdminPage";
// import CuratorPage from "./views/CuratorPage";
import SignupPage from "./views/signupPage/SignupPage";;
// import MuseumContactForm from "./components/landingSections/MuseumContactForm";
// import PaintingPage from "./views/paintings/PaintingPage";
// import PaintingPage from "./views/PaintingPage";
// import { DashboardPage } from './views';
import AppRouter from '../src/router/Router';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        {/* <Route element={<ProtectedRoute allowedRoles={["admin", "curator"]} />}>
          <Route path="/dashboard" element={<DashboardPage />} />
        </Route> */}
        {/* <Route path="/museums" element={<MuseumPage />} /> */}
        {/* <Route path="/admin" element={<AdminPage />} /> */}
        {/* <Route path="/curator" element={<CuratorPage />} /> */}
        <Route path="/exhibitions" element={<ExhibitionsPage />} />
        <Route path="/paintings" element={<PaintingsPage />} />
        {/* <Route path="/exhibitions/:id" element={<ExhibitionDetailPage />} /> */}
        {/* <Route path="/all-paintings" element={<AllPaintingsPage />} /> */}
        {/* <Route path="/artists" element={<ArtistPage />} /> */}
        <Route path="/signin" element={<SigninPage />} />

        <Route path="/signup" element={<SignupPage />} />
        {/* <Route path="/museum_contact" element={<MuseumContactForm />} /> */}
        {/* <Route path="/paintings" element={<PaintingPage />} /> */}
        {/* <Route path="/profile" element={<ProfilePage />} /> */}
      </Routes>
      <AppRouter />
    </Router>
  );
};

export default App;
