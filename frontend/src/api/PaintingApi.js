import API from "./AxiosInstance";
// PUBLIC
// Get all paintings
export const getAllPaintings = async (page = 1, limit = 6, search = "", style = "All") => {
  const params = { page, limit, search };

  if (!style || style.toLowerCase() === "all") {
    const response = await API.get(`/paintings`, { params });
    return response.data;
  } else {
    const response = await API.get(`/paintings/style/${style}`, { params });
    return response.data;
  }
};

export const getDistinctStyles = async () => {
  const response = await API.get("/paintings/unique");
  return response.data;
}

// Get one painting by ID
export const getPaintingById = async (id) => {
  const response = await API.get(`/paintings/${id}`);
  return response.data;
};
// PROTECTED
// Dashboard (admin & curator)
export const fetchDashboardPaintings = async (params = {}) => {
  const res = await API.get("/paintings/dashboard", { params });
  return res.data;
};

// By‑user (admin or self)
export const getPaintingsByUser = async (userId) => {
  const res = await API.get(`/paintings/by-user/${userId}`);
  return res.data;
};

// Create (admin & curator)
export const createPainting = async (formData) => {
  const res = await API.post("/paintings", formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
  return res.data;
};

// Update (owner, admin, same‑museum)
export const updatePainting = async (id, formData) => {
  const res = await API.put(`/paintings/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
  return res.data;
};

// Delete (owner, admin, same‑museum)
export const deletePainting = async (id) => {
  const res = await API.delete(`/paintings/${id}`);
  return res.data;
};