import API from "./api";
// credentials should be an object like { email: "...", password: "..." }
export const loginUser = async (credentials) => {
  // POST to /auth/login on your backend
  const response = await API.post("https://5050/api/auth/login", credentials);
  // Expect response.data to be { token, user }
  return response.data;
};