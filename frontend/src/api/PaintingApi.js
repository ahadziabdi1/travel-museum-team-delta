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

// Get paintings created by a specific user (requires token)
export const getPaintingsByUser = async (userId) => {
  const response = await API.get(`/paintings/by-user/${userId}`);
  return response.data;
};

// Create a new painting
export const createPainting = async (paintingData) => {
  const response = await API.post("/paintings", paintingData);
  return response.data;
};

// Update painting
export const updatePainting = async (id, updatedData) => {
  const response = await API.put(`/paintings/${id}`, updatedData);
  return response.data;
};

// Delete painting
export const deletePainting = async (id) => {
  const response = await API.delete(`/paintings/${id}`);
  return response.data;
};
