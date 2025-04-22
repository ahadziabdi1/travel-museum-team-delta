import API from "./AxiosInstance";

export const getAllMuseums = async () => {
  const res = await API.get("/museums?limit=1000");
  return res.data.data || []; // ← OVO JE KLJUČNO!
};
