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
import SignupPage from "@/views/signupPage/SignUpPage/SignupPage";
import ContactPage from "@/views/ContactPage/ContactPage";
import ConfirmCodeWrapper from "@/components/signup/confirmCode/ConfirmCodeWrapper";

export default function AppRouter() {
  const location = useLocation();
  const noHeaderRoutes = ['/signin', '/dashboard', '/signup', '/confirm-code'];
  const noFooterRoutes = ['/signin', '/dashboard', '/signup', '/confirm-code'];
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
        <Route path="/artists/:artist_id" element={<ArtistDetails />} />
        <Route path="/exhibitions" element={<ExhibitionsPage />} />
        <Route path="/exhibitions/:id" element={<ExhibitionDetailPage />} />
        <Route path="/artists" element={<ArtistPage />} />
        <Route path="/paintings" element={<PaintingsPage />} />
        <Route path="/signin" element={<SigninPage />} />
        <Route path="/confirm-code" element={<ConfirmCodeWrapper />} />
        <Route path="/signup" element={<SignupPage />}/>
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/paintings/:id" element={<PaintingDetailsPage />} />
        <Route path="/museums" element={<MuseumPage />} />
        <Route path="/museum/:id" element={<MuseumDetailsPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      {!noFooterRoutes.includes(location.pathname) && <Footer />}
    </>

  );
}