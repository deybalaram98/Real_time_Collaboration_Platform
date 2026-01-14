import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:5000/api",
// });

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

API.interceptors.request.use((req) => {
  req.headers.Authorization = `Bearer ${localStorage.getItem("token")}`;
  return req;
});

// Create document (with title)
export const createDocument = (data) => API.post("/documents", data);

// Get my + shared documents
export const getDocuments = () => API.get("/documents");

// Get single document
export const getDocument = (id) => API.get(`/documents/${id}`);

// ✅ NEW: Share document with another user (by email)
export const shareDocument = (id, email) =>
  API.post(`/documents/${id}/share`, { email });
