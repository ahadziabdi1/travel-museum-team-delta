import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import 'bootstrap-icons/font/bootstrap-icons.css';
import AppRouter from '../src/router/Router';

const App = () => {
  return (
    <Router>
      <AppRouter />
    </Router>
  );
};

export default App;
