import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { LandingPage } from '../views';
import ProtectedRoute from "@/router/ProtectedRoute";
import ExhibitionsPage from "../views/exhibitions/exhibitionsPage/ExhibitionsPage";
import ExhibitionDetailPage from "../views/exhibitions/exhibitionDetails/ExhibitionDetailsPage";
import ArtistPage from "../views/artists/artistsPage/ArtistsPage";
import SigninPage from "../views/signinPage/SigninPage";
import PaintingsPage from "../views/paintings/PaintingPage";
import { DashboardPage } from "../views";
import ArtistDetails from "../views/artists/artistDetailsPage/ArtistDetailsPage";
import ProfilePage from "../views/profilePage/ProfilePage";
import PaintingDetailsPage from "@/views/paintingDetailsPage/PaintingDetailsPage";
import Header from "../components/header/Header";
import Footer from "@/components/footer/Footer";

export default function AppRouter() {
  const location = useLocation();

  const noHeaderRoutes = ['/signin', '/dashboard', '/register'];
  const noFooterRoutes = ['/signin', '/dashboard', '/register'];

  return (
    <>
      {!noHeaderRoutes.includes(location.pathname) && <Header />}
      {/* Uncomment the protected route block if needed */}
      {/* <Route element={<ProtectedRoute allowedRoles={["admin", "curator"]} />}>
        <Route path="/dashboard" element={<DashboardPage />} />
      </Route> */}
      
      <Route path="/artist/:artist_id" element={<ArtistDetails />} />
      <Route path="/exhibitions" element={<ExhibitionsPage />} />
      <Route path="/exhibitions/:id" element={<ExhibitionDetailPage />} />
      <Route path="/artists" element={<ArtistPage />} />
      <Route path="/paintings" element={<PaintingsPage />} />
      <Route path="/signin" element={<SigninPage />} />
      <Route path="/profile" element={<ProfilePage />} /> 
      <Route path="/paintings/:id" element={<PaintingDetailsPage />} />
      <Routes>
        <Route path="/" element={<LandingPage />} />

        {/* <Route element={<ProtectedRoute allowedRoles={["admin", "curator"]} />}>
          <Route path="/dashboard" element={<DashboardPage />} />
        </Route> */}
        <Route path="/artist/:artist_id" element={<ArtistDetails />} />
        <Route path="/exhibitions" element={<ExhibitionsPage />} />
        <Route path="/exhibitions/:id" element={<ExhibitionDetailPage />} />
        <Route path="/artists" element={<ArtistPage />} />
        <Route path="/paintings" element={<PaintingsPage />} />
        <Route path="/signin" element={<SigninPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>

      {!noFooterRoutes.includes(location.pathname) && <Footer />}
    </>

  );
}