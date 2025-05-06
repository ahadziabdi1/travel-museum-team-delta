import API from "./AxiosInstance";
// — Public registration Faris—
export const createUser          = (data) => API.post("/users", data);
<<<<<<< HEAD

// — Self-service (any authenticated user) Amina—
export const getCurrentUser      = () => API.get("/users/me");
export const updateCurrentUser   = (data) => API.patch("/users/me", data);
export const deleteCurrentUser   = () => API.delete("/users/me");

// — Admin or “self” endpoints —
export const getUserById         = (id) => API.get(`/users/${id}`);
export const updateUser          = (id, data) => API.put(`/users/${id}`, data);

// — Admin-only endpoints —
export const deleteUser          = (id) => API.delete(`/users/${id}`);
export const toggleBlockUser     = (id) => API.patch(`/users/${id}/block`);
export const getUsers = (page = 1, limit = 10, filters = {}) => {
  return API.get("/users", { params: { page, limit, ...filters } });
=======

// — Self-service (any authenticated user) Amina—
export const getCurrentUser      = () => API.get("/users/me");
export const updateCurrentUser   = (data) => API.patch("/users/me", data);
export const deleteCurrentUser   = () => API.delete("/users/me");

// — Admin or “self” endpoints —
export const getUserById         = (id) => API.get(`/users/${id}`);
export const updateUser          = (id, data) => API.put(`/users/${id}`, data);

// — Admin-only endpoints —
export const deleteUser          = (id) => API.delete(`/users/${id}`);
export const toggleBlockUser     = (id) => API.patch(`/users/${id}/block`);
export const getUsers = (page = 1, limit = 10, filters = {}) => {
  return API.get("/users", { params: { page, limit, ...filters } });









>>>>>>> 046e7c3ac99f9e5dd9fa4b69b881850f650624c9
};
