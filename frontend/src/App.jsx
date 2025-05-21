import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import 'bootstrap-icons/font/bootstrap-icons.css';
import AppRouter from './router/Router';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import NotificationListener from './components/notifications/NotificationListener';
import AutoLogout from "./features/auth/AutoLogout";

const App = () => {
  return (
    <Router>
      <AutoLogout />
      <AppRouter />
      <NotificationListener />
      <ToastContainer position="top-right" autoClose={4000} theme="colored" />
    </Router>
  );
};
export default App;