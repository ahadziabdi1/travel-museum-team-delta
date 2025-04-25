// src/utils/auth.js
import { jwtDecode } from 'jwt-decode';

export const getToken = () => localStorage.getItem('token');

export const getCurrentUser = () => {
  const token = getToken();
  if (!token) return null;
  
  try {
    const decoded = jwtDecode(token);
    
    // Return a consistent user object structure
    return {
      id: decoded.id,           // Make sure this matches your token
      name: decoded.name,       // From token
      email: decoded.email,     // From token
      role: decoded.role,       // From token
      is_blocked: decoded.is_blocked || false,
      is_verified: decoded.is_verified || false,
      token: token              // Include the actual token
    };
  } catch (e) {
    console.error("Token decoding failed:", e);
    return null;
  }
};

export const isLoggedIn = () => !!getCurrentUser();

// Add this new utility to get both user and token
export const getAuthData = () => {
  const token = getToken();
  if (!token) return { user: null, token: null };
  
  try {
    const decoded = jwtDecode(token);
    return {
      user: {
        id: decoded.id,
        name: decoded.name,
        email: decoded.email,
        role: decoded.role,
        is_blocked: decoded.is_blocked || false,
        is_verified: decoded.is_verified || false
      },
      token: token
    };
  } catch (e) {
    console.error("Token decoding failed:", e);
    return { user: null, token: null };
  }
};