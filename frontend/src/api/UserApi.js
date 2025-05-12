import API from "./AxiosInstance";
// — Public registration Faris—
export const createUser          = (data) => API.post("/users", data);
export const verifyCode = ({ email, code }) => API.post("/users/verify-code", { email, code });

// — Self-service (any authenticated user) Amina—
export const getCurrentUser      = () => API.get("/users/me");
export const updateCurrentUser   = (data) => API.patch("/users/me", data);
export const deleteCurrentUser   = () => API.delete("/users/me");
export const uploadProfilePicture = (formData) => 
  API.patch('/users/me', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });


// — Admin or “self” endpoints —
export const getUserById         = (id) => API.get(`/users/${id}`);
export const updateUser          = (id, data) => API.put(`/users/${id}`, data);

// — Admin-only endpoints —
export const deleteUser          = (id) => API.delete(`/users/${id}`);
export const toggleBlockUser     = (id) => API.patch(`/users/${id}/block`);
export const getUsers = (page = 1, limit = 10, filters = {}) => {
  return API.get("/users", { params: { page, limit, ...filters } });
};

<<<<<<< HEAD

=======
// — Password reset Amina—
export const changePassword = (data) => API.patch("/users/change-password", data);
>>>>>>> 235ffe42049a134f65b05dd9fe8ffbac24200f06
