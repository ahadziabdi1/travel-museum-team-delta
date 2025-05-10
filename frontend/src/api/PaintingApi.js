import API from "./AxiosInstance";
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
export const fetchDashboardPaintings = async (params = {}) => {
  const { data } = await API.get("/paintings/dashboard", { params });
  return data; 
};

export const fetchPaintingsByUser = async (userId, params = {}) => {
  const { data } = await API.get(`/paintings/by-user/${userId}`, { params });
  return data;             
};
export const createPainting = formData =>
  API.post("/paintings", formData, { headers: { "Content-Type": "multipart/form-data" } });

export const updatePainting = (id, formData) =>
  API.put(`/paintings/${id}`, formData, { headers: { "Content-Type": "multipart/form-data" } });

export const deletePainting = id =>
  API.delete(`/paintings/${id}`);