import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const getExtensions = async (params = {}) => {
  const response = await api.get("/extensions", { params });
  return response.data;
};

export const getKeywords = async () => {
  const response = await api.get("/keywords");
  return response.data;
};

export const createKeyword = async (term) => {
  const response = await api.post("/keywords", { term });
  return response.data;
};

export const deleteKeyword = async (id) => {
  const response = await api.delete(`/keywords/${id}`);
  return response.data;
};

export const refreshFirefox = async () => {
  const response = await api.post("/refresh/firefox");
  return response.data;
};

export const refreshChrome = async () => {
  const response = await api.post("/refresh/chrome");
  return response.data;
};

export const rescoreExtensions = async () => {
  const response = await api.post("/refresh/rescore");
  return response.data;
};

export default api;
