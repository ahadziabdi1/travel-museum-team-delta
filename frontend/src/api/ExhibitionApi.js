import API from './AxiosInstance';

export const getExhibitions = async ({ page = 1, limit = 10, filter, search } = {}) => {
  const params = { page, limit };
  if (filter) params.filter = filter;
  if (search) params.search = search;
  return API.get('/exhibitions', { params });
};

export const getDashboardExhibitions = async ({
  page = 1,
  limit = 10,
  search,
  is_published,
  filter
} = {}) => {
  const params = { page, limit };
  if (search)        params.search = search;
  if (filter)        params.filter = filter;
  if (is_published !== undefined) {
    params.is_published = is_published;
  }
  return API.get('/exhibitions/dashboard', { params });
};

export const getExhibitionById = async (id) =>
  API.get(`/exhibitions/${id}`);

// ✏️ Create / update / delete / publish
export const createExhibition = async (data) =>
  API.post('/exhibitions', data);

export const updateExhibition = async (id, data) =>
  API.put(`/exhibitions/${id}`, data);

export const deleteExhibition = async (id) =>
  API.delete(`/exhibitions/${id}`);

export const publishExhibition = async (id) =>
  API.post(`/exhibitions/${id}/publish`);

export const addPaintingsToExhibition = async (exhibitionId, paintingIds) =>
  API.post(`/exhibitions/${exhibitionId}/paintings`, {
    painting_ids: paintingIds
  });

export const removePaintingsFromExhibition = (exhibitionId, ids) =>
  API.delete(`/exhibitions/${exhibitionId}/paintings`, {
    data: { painting_ids: ids }
  });

export const getPaintingsByExhibition = async (
  exhibitionId,
  { page = 1, limit = 6 } = {}
) => {
  const params = { page, limit };
  return API.get(`/exhibitions/${exhibitionId}/paintings`, { params });
};

export const getAvailablePaintings = (
  exhibitionId = null,
  start_date,
  end_date,
  page = 1,
  limit = 24
) => {
  const params = { page, limit };
  if (start_date) params.start_date = start_date;
  if (end_date)   params.end_date   = end_date;

  const url = exhibitionId
    ? `/exhibitions/${exhibitionId}/available-paintings`  // edit mode
    : `/exhibitions/temp/available-paintings`;            // add mode

  return API.get(url, { params });
};

export const getDraftExhibitions = async ({ page = 1, limit = 10, search } = {}) => {
  const params = { page, limit, is_published: false };
  if (search) params.search = search;
  return API.get("/exhibitions/dashboard", { params });
};
