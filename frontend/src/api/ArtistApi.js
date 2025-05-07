import API from "./AxiosInstance";

export const fetchDashboardArtists = (params) =>
    API.get('/artists/dashboard', { params });

export const createArtist = (formData) =>
    API.post('/artists', formData, { headers: { 'Content-Type': 'multipart/form-data' } });

export const updateArtist = (id, formData) =>
    API.put(`/artists/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });

export const deleteArtist = (id) =>
    API.delete(`/artists/${id}`);
