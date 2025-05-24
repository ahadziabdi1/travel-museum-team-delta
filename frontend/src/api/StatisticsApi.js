import API from "./AxiosInstance";

export const getStatistics = async () => {
  const res = await API.get("/statistics/counts");
  return res.data;
};

export const getUserMonthlyChart = async () => {
  const res = await API.get("/statistics/user-monthly-chart");
  return res.data;
};

export const getAllExhibitions = async () => {
  const res = await API.get("/exhibitions");
  return res.data;
};

export const getReviewSummaryByExhibition = async (id) => {
  const res = await API.get(`/reviews/exhibition/${id}/summary`);
  return res.data;
};

export const getMostFavoritedPaintings = async (token) => {
  const response = await API.get('/favorites/stats/most-favorited', {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  return response.data;
};

export const getCuratorStats = async () => {
  const res = await API.get('/statistics/curators/stats');
  return res.data;
};

export const getCuratorExhibitionStats = async (curatorId) => {
  const res = await API.get(`/exhibitions/curator/${curatorId}/stats`);
  return res.data;
};

export const getCuratorActivityHeatmap = async (curatorId) => {
  const res = await API.get(`/statistics/${curatorId}/activity-heatmap`);
  return res.data;
};

export const getUserActivityHeatmap = async () => {
  try {
    const token = localStorage.getItem("token");
    const response = await API.get("/statistics/chart/active-users/raw", {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching user activity heatmap:", error);
    throw error;
  }
};

export const getBlockedUserStats = async () => {
  const token = localStorage.getItem("token");
  const res = await API.get("/statistics/users-block-stats", {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

export const getCuratorMostFavoritedPaintings = async (curatorId) => {
  try {
    const token = localStorage.getItem("token");

    const response = await API.get(`/statistics/curator-favorites/${curatorId}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    return response.data;
  } catch (error) {
    console.error("Error fetching curator's most favorited paintings:", error);
    throw error;
  }
};
