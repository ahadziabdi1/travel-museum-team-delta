import API from "./AxiosInstance"; 

export const getStatusesByPaintingId = (paintingId, { page = 1, limit = 10, status = '' } = {}) => {
  const queryParams = new URLSearchParams();
  queryParams.append("page", page);
  queryParams.append("limit", limit);
  if (status) queryParams.append("status", status);

  return API.get(`/painting_status/painting/${paintingId}/status?${queryParams.toString()}`);
};

export const createStatusForPainting = (paintingId, formData) => {
  return API.post(`/painting_status/painting/${paintingId}/status`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};

export const deleteStatus = async (id) => {
  return API.delete(`/painting_status/${id}`);
};
