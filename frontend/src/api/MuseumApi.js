import API from "./AxiosInstance";

export const getMuseums = async (page = 1, limit = 10, search = "") => {
  const res = await API.get("/museums", {
    params: { page, limit, search }
  });
  // { data: rows, total: count }
  return res.data;
};

export const getAllMuseums = async () => {
  const res = await API.get("/museums?limit=1000");
  return res.data.data || [];   
  //sve vraća sa limitom
};

export const createMuseum = (formData) => {
  return API.post("/museums", formData);
};

export const updateMuseum = (id, formData) => {
  return API.put(`/museums/${id}`, formData);
};

export const deleteMuseum = (id) => {
  return API.delete(`/museums/${id}`);
};
