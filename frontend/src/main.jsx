// src/main.jsx (ili src/index.js)
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import SocketProvider from './context/SocketProvider'; 
import App from './App.jsx';
import store from './store';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './styles/index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <SocketProvider> 
        <App />
      </SocketProvider>
    </Provider>
  </StrictMode>
);
