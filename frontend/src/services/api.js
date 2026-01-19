import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000/api"   // ✅ MUST include /api
});

API.interceptors.request.use(req => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

API.interceptors.response.use(
  res => res,
  err => Promise.reject(err)
);

export default API;
