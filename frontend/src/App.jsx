import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import 'bootstrap-icons/font/bootstrap-icons.css';
import AppRouter from './router/Router';
import { ToastContainer } from 'react-toastify';
import NotificationListener from './components/notifications/NotificationListener';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  return (
    <Router>
      <AppRouter />
      <NotificationListener  position="top-right" /> 
      <ToastContainer position="top-right" autoClose={4000} theme="colored" />
    </Router>
  );
};
export default App;