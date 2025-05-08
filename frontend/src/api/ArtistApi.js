import API from "./AxiosInstance";

// Public list for page
export const fetchArtists = async (params = {}) => {
  const res = await API.get("/artists", { params });
  return res.data;
};

// Get one artist by ID
export const fetchArtistById = async (id) => {
  const res = await API.get(`/artists/${id}`);
  return res.data;
};

export const getAllNationalities = async () => {
  const res = await API.get("/artists/nationalities");
  return res.data;
};


export async function fetchDashboardArtists(params) {
  const res     = await API.get("/artists/dashboard", { params });
  return res.data.data || res.data;
}

export async function fetchArtistsByUser(userId, params) {
  const res     = await API.get(`/artists/user/${userId}`, { params });
  return res.data.data || res.data;
}


export const createArtist = async (formData) => {
  const res = await API.post("/artists", formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
  return res.data;
};

// Update (owner/admin/curator‑same‑museum)
export const updateArtist = async (id, formData) => {
  const res = await API.put(`/artists/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
  return res.data;
};

// Delete (owner/admin/curator‑same‑museum)
export const deleteArtist = async (id) => {
  const res = await API.delete(`/artists/${id}`);
  return res.data;
};
