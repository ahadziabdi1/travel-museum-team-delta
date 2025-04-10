// import React from "react";
// import { BrowserRouter as Router } from "react-router-dom";
// import { Routes, Route, Link } from "react-router-dom";
// import 'bootstrap-icons/font/bootstrap-icons.css';
// import ProtectedRoute from "@/router/ProtectedRoute";
// import ExhibitionDetailPage from "@/views/exhibitions/exhibitionDetails/ExhibitionDetailsPage";
// import ArtistPage from "@/views/artists/artistsPage/ArtistsPage";
// import ExhibitionsPage from "./views/exhibitions/exhibitionsPage/ExhibitionsPage";
// import SigninPage from "./views/signinPage/SigninPage";
// import PaintingsPage from "./views/paintings/PaintingPage";
// import MuseumPage from "@/views/museum/museumsPage/MuseumsPage";
// import MuseumDetailsPage from "@/views/museum/museumDetailsPage/MuseumDetailsPage";
// import { DashboardPage } from './views';
// import ArtistDetails from "@/views/artists/artistDetailsPage/ArtistDetailsPage";
// // import PaintingDetailsPage from "./views/PaintingDetailsPage";
// // import LoginPage from "./views/LoginPage";
// // import ContactPage from "./views/ContactPage";
// // import AllPaintingsPage from "./views/AllPaintingsPage";
// // import ArtistPage from "./views/ArtistsPage";
// // import AdminPage from "./views/AdminPage";
// // import CuratorPage from "./views/CuratorPage";
// import SignupPage from "./views/signupPage/SignupPage";;
// // import MuseumContactForm from "./components/landingSections/MuseumContactForm";
// // import PaintingPage from "./views/paintings/PaintingPage";
// import ProfilePage from "./views/profilePage/ProfilePage";
// import { LandingPage } from "./views";



// const App = () => {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<LandingPage />} />
//         <Route element={<ProtectedRoute allowedRoles={["admin", "curator"]} />}>
//           <Route path="/dashboard" element={<DashboardPage />} />
//         </Route>
//         <Route path="/exhibitions" element={<ExhibitionsPage />} />
//         <Route path="/exhibitions/:id" element={<ExhibitionDetailPage />} />
//         <Route path="/museums" element={<MuseumPage />} />
//         <Route path="/museum/:id" element={<MuseumDetailsPage />} />
//         {/* <Route path="/all-paintings" element={<AllPaintingsPage />} /> */}
//         <Route path="/artists" element={<ArtistPage />} />
//         {/* <Route path="/signin" element={<LoginPage />} /> */}
//         <Route path="/paintings" element={<PaintingsPage />} />
//         {/* <Route path="/all-paintings" element={<AllPaintingsPage />} /> */}
//         <Route path="/signin" element={<SigninPage />} />

//         <Route path="/signup" element={<SignupPage />} />
//         {/* <Route path="/museum_contact" element={<MuseumContactForm />} /> */}
//         <Route path="/profile" element={<ProfilePage />} />
//       </Routes>
//       {/* <AppRouter /> */}
//     </Router>
//   );
// };

// export default App;


import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import 'bootstrap-icons/font/bootstrap-icons.css';
import AppRouter from './router/Router';
const App = () => {
  return (
    <Router>
      <AppRouter />
    </Router>
  );
};
export default App;
