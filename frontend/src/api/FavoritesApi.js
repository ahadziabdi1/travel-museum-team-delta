import API from './AxiosInstance';

export const getRecentFavorites = async (userId, limit = 5, token) => {
  const response = await API.get(`/favorites/${userId}?limit=${limit}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const getFavorites = async (userId, params = {}, token) => {
  const response = await API.get(`/favorites/${userId}`, {
    params,
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};
