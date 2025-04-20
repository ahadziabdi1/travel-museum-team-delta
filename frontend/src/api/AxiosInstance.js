// src/api/axiosInstance.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5050/api", 
 // withCredentials: true, -  ako koristiš cookies/token auth
});

export default API;
