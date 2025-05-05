import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { LandingPage } from '../views';
import ProtectedRoute from "@/router/ProtectedRoute";
import ExhibitionsPage from "../views/exhibitions/exhibitionsPage/ExhibitionsPage";
import ExhibitionDetailPage from "../views/exhibitions/exhibitionDetails/ExhibitionDetailsPage";
import ArtistPage from "../views/artists/artistsPage/ArtistsPage";
import SigninPage from "../views/signinPage/SigninPage";
import PaintingsPage from "../views/paintings/paintingsPage/PaintingPage";
import { DashboardPage } from "../views";
import ArtistDetails from "../views/artists/artistDetailsPage/ArtistDetailsPage";
import ProfilePage from "../views/profilePage/ProfilePage";
import PaintingDetailsPage from "@/views/paintings/paintingDetailsPage/PaintingDetailsPage";
import Header from "../components/header/Header";
import Footer from "@/components/footer/Footer";
import MuseumPage from "@/views/museum/museumsPage/MuseumsPage";
import MuseumDetailsPage from "@/views/museum/museumDetailsPage/MuseumDetailsPage";
import SignupPage from "@/views/signupPage/SignupPage";
import ContactPage from "@/views/ContactPage/ContactPage"
import FavoritesPage from "@/views/favoritesPage/FavoritesPage";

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
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route element={<ProtectedRoute allowedRoles={["admin", "curator"]} />}>
          <Route path="/dashboard" element={<DashboardPage />} />
        </Route>
        <Route path="/artist/:artist_id" element={<ArtistDetails />} />
        <Route path="/exhibitions" element={<ExhibitionsPage />} />
        <Route path="/exhibitions/:id" element={<ExhibitionDetailPage />} />
        <Route path="/artists" element={<ArtistPage />} />
        <Route path="/paintings" element={<PaintingsPage />} />
        <Route path="/signin" element={<SigninPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/paintings/:id" element={<PaintingDetailsPage />} />
        <Route path="/museums" element={<MuseumPage />} />
        <Route path="/museum/:id" element={<MuseumDetailsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
      </Routes>
      {!noFooterRoutes.includes(location.pathname) && <Footer />}
    </>

  );
}