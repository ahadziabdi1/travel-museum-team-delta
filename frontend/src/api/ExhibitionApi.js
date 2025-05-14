import API from './AxiosInstance';

// Public listing
export const getExhibitions = async ({ page = 1, limit = 10, filter, search } = {}) => {
  const params = { page, limit };
  if (filter) params.filter = filter;
  if (search) params.search = search;
  return API.get('/exhibitions', { params });
};

// Dashboard (admin & curator) listing
export const getDashboardExhibitions = async ({ page = 1, limit = 10, filter, search } = {}) => {
  const params = { page, limit };
  if (filter) params.filter = filter;
  if (search) params.search = search;
  return API.get('/exhibitions/dashboard', { params });
};

// Fetch one exhibition
export const getExhibitionById = async (id) =>
  API.get(`/exhibitions/${id}`);

//Create / Update / Delete / Publish
export const createExhibition = async (data) =>
  API.post('/exhibitions', data);

export const updateExhibition = async (id, data) =>
  API.put(`/exhibitions/${id}`, data);

export const deleteExhibition = async (id) =>
  API.delete(`/exhibitions/${id}`);

export const publishExhibition = async (id) =>
  API.post(`/exhibitions/${id}/publish`);

//Manage paintings on an exhibition

export const addPaintingsToExhibition = async (exhibitionId, paintingIds) =>
  API.post(`/exhibitions/${exhibitionId}/paintings`, { painting_ids: paintingIds });

export const getPaintingsByExhibition = async (exhibitionId, { page = 1, limit = 6 } = {}) => {
  const params = { page, limit };
  return API.get(`/exhibitions/${exhibitionId}/paintings`, { params });
};

// fetch the ones not yet in the exhibition
export const getAvailablePaintings = (exhibitionId) =>
  API.get(`/exhibitions/${exhibitionId}/available-paintings`)
     .then(res => res.data);

// remove selected paintings
export const removePaintingsFromExhibition = (exhibitionId, ids) =>
  API.delete(`/exhibitions/${exhibitionId}/paintings`, { data:{ painting_ids: ids } });

export const getUnattachedPaintings = (exhibitionId = '') => {
  // if you pass an ID, hits our new backend route:
  if (exhibitionId) {
    return API
      .get(`/exhibitions/${exhibitionId}/available-paintings`)
      .then(res => res.data);
  }
  return API
    .get('/paintings')
    .then(res => res.data);
};