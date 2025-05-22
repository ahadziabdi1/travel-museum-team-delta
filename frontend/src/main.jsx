import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import socket from "@/socket"; 
import SocketProvider from './context/SocketProvider';
import App from './App.jsx';
import store from './store';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './styles/index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <SocketProvider value={socket}>
        <App />
      </SocketProvider>
    </Provider>
  </StrictMode>
);
