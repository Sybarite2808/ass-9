import axios from "axios";

export const http = axios.create({ 
  baseURL: "http://localhost:3001", 
  timeout: 8000 
});

http.interceptors.response.use(
  r => r,
  e => Promise.reject(new Error(e?.response?.data?.message || e.message || "Network error"))
);
