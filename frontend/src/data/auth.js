// src/utils/auth.js
import { jwtDecode } from 'jwt-decode';

export const getToken = () => localStorage.getItem('token');

export const getCurrentUser = () => {
  const token = getToken();
  if (!token) return null;
  try {
    return jwtDecode(token);
  } catch (e) {
    return null;
  }
};

export const isLoggedIn = () => !!getCurrentUser();
