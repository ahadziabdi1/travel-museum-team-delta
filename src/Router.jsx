import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import MuseumPage from "./views/MuseumPage";

const AppRouter = () => {
  return (
    <Router>
      <Routes>
        <Route path="/museum" element={<MuseumPage />} />
        {/* Add other routes here */}
      </Routes>
    </Router>
  );
};

export default AppRouter;