import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import 'bootstrap-icons/font/bootstrap-icons.css';
// ovdje dodajite pageve koje imamo u views u zagradu redom
import { LandingPage } from './views';
import ProtectedRoute from "@/router/ProtectedRoute";
<<<<<<< HEAD
import LandingPage from "./views/landingPage/LandingPage";
import SigninPage from "./views/signinPage/SigninPage";
import ExhibitionsPage from "./views/exhibitions/exhibitionsPage/ExhibitionsPage";
import ExhibitionDetailPage from "./views/exhibitions/exhibitionDetails/ExhibitionDetailsPage";
import ArtistPage from "./views/artists/artistsPage/ArtistsPage";
import PaintingsPage from "./views/paintings/PaintingPage";
import PaintingsDetailsPage from "./views/paintingDetailsPage/PaintingDetailsPage";
// import ExhibitionDetailPage from "./views/ExhibitionDetailsPage";
// import MuseumPage from "./views/MuseumPage";
=======
import ExhibitionDetailPage from "@/views/exhibitions/exhibitionDetails/ExhibitionDetailsPage";
import ArtistPage from "@/views/artists/artistsPage/ArtistsPage";
import ExhibitionsPage from "./views/exhibitions/exhibitionsPage/ExhibitionsPage";
import SigninPage from "./views/signinPage/SigninPage";
import PaintingsPage from "./views/paintings/PaintingPage";
import MuseumPage from "@/views/museum/museumsPage/MuseumsPage";
import MuseumDetailsPage from "@/views/museum/museumDetailsPage/MuseumDetailsPage";
import { DashboardPage } from './views';
import ArtistDetails from "@/views/artists/artistDetailsPage/ArtistDetailsPage";
>>>>>>> 3c33ddbd814d2aebd863c2736b80f27e4a253c8b
// import PaintingDetailsPage from "./views/PaintingDetailsPage";
// import LoginPage from "./views/LoginPage";
// import ContactPage from "./views/ContactPage";
// import AllPaintingsPage from "./views/AllPaintingsPage";
// import AdminPage from "./views/AdminPage";
// import CuratorPage from "./views/CuratorPage";
// import RegisterPage from "./views/RegisterPage";;
// import MuseumContactForm from "./components/landingSections/MuseumContactForm";
// import PaintingPage from "./views/paintings/PaintingPage";
<<<<<<< HEAD
import { DashboardPage } from './views';
import ArtistDetails from "./views/artists/artistDetailsPage/ArtistDetailsPage";
// import PaintingPage from "./views/PaintingPage";
// import { DashboardPage } from './views';

=======
>>>>>>> 3c33ddbd814d2aebd863c2736b80f27e4a253c8b
// import ProfilePage from "./views/ProfilePage";



const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        {/* <Route element={<ProtectedRoute allowedRoles={["admin", "curator"]} />}>
          <Route path="/dashboard" element={<DashboardPage />} />
<<<<<<< HEAD
        </Route> */}
        {/* <Route path="/museums" element={<MuseumPage />} /> */}
=======
        </Route>
>>>>>>> 3c33ddbd814d2aebd863c2736b80f27e4a253c8b
        {/* <Route path="/admin" element={<AdminPage />} /> */}
        {/* <Route path="/curator" element={<CuratorPage />} /> */}
        <Route path="/artist/:artist_id" element={<ArtistDetails />} />
        <Route path="/exhibitions" element={<ExhibitionsPage />} />
        <Route path="/exhibitions/:id" element={<ExhibitionDetailPage />} />
<<<<<<< HEAD
        <Route path="/paintings" element={<PaintingsPage />} />
        {/* <Route path="/exhibitions/:id" element={<ExhibitionDetailPage />} /> */}
=======
        <Route path="/museums" element={<MuseumPage />} />
        <Route path="/museum/:id" element={<MuseumDetailsPage />} />
>>>>>>> 3c33ddbd814d2aebd863c2736b80f27e4a253c8b
        {/* <Route path="/all-paintings" element={<AllPaintingsPage />} /> */}
        <Route path="/artists" element={<ArtistPage />} />
        {/* <Route path="/signin" element={<LoginPage />} /> */}
        <Route path="/paintings" element={<PaintingsPage />} />
        {/* <Route path="/artists" element={<ArtistPage />} /> */}
        <Route path="/signin" element={<SigninPage />} />
        {/* <Route path="/signup" element={<RegisterPage />} /> */}
        {/* <Route path="/museum_contact" element={<MuseumContactForm />} /> */}
        {/* <Route path="/paintings" element={<PaintingPage />} /> */}
        {/* <Route path="/profile" element={<ProfilePage />} /> */}
        <Route path="/paintings/:id" element={<PaintingsDetailsPage />} />
      </Routes>
    </Router>
  );
};

export default App;