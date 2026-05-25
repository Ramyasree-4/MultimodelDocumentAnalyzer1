import axios from "axios";

// Ensure baseURL always ends with /api
function getBaseURL() {
  const url = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
  // If someone set VITE_API_URL without /api at the end, add it
  return url.endsWith("/api") ? url : `${url.replace(/\/$/, "")}/api`;
}

const api = axios.create({
  baseURL: getBaseURL()
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("mda_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function getFileUrl(fileName) {
  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
  return `${apiUrl.replace(/\/api$/, "")}/uploads/${fileName}`;
}

export default api;
