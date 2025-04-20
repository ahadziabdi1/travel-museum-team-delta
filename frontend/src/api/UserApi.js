import API from "./AxiosInstance";

export const getAllUsers = () => API.get("/users");
export const getUserById = (id) => API.get(`/users/${id}`);
export const createUser = async (data) => {
    try {
      const res = await API.post("/users", data);
      console.log("Uspješno kreiran korisnik:", res.data);
      return res.data;
    } catch (err) {
      console.error("Greška prilikom kreiranja korisnika:", err.response?.data || err.message);
      throw err;
    }
  };
  
export const updateUser = (id, data) => API.put(`/users/${id}`, data);
export const deleteUser = (id) => API.delete(`/users/${id}`);
export const toggleBlockUser = (id) => API.patch(`/users/${id}/block`);
