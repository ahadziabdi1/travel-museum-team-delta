import API from "./AxiosInstance";

export const getStatistics = async () => {
  const res = await API.get("/statistics/counts");
  return res.data;
};
